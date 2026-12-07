import { handleCvCors } from '../../lib/cvCors.js';
import { createClient } from '@supabase/supabase-js';
import {
  createHmac,
  randomBytes
} from 'node:crypto';

export const config = {
  api: {
    bodyParser: false
  }
};

const MAX_BODY_SIZE = 16 * 1024;
const DOWNLOAD_EXPIRY_MINUTES = 15;

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function createHttpError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function setSecurityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
}

async function parseRequestBody(req) {
  let bodyBuffer;

  if (Buffer.isBuffer(req.body)) {
    bodyBuffer = req.body;
  } else if (typeof req.body === 'string') {
    bodyBuffer = Buffer.from(req.body, 'utf8');
  } else if (
    req.body &&
    typeof req.body === 'object'
  ) {
    let serialized;

    try {
      serialized = JSON.stringify(req.body);
    } catch {
      throw createHttpError('Invalid request body', 400);
    }

    if (typeof serialized !== 'string') {
      throw createHttpError('Invalid request body', 400);
    }

    bodyBuffer = Buffer.from(serialized, 'utf8');
  } else {
    const chunks = [];
    let totalSize = 0;

    for await (const chunk of req) {
      const buffer = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(chunk);

      totalSize += buffer.length;

      if (totalSize > MAX_BODY_SIZE) {
        throw createHttpError('Request body too large', 413);
      }

      chunks.push(buffer);
    }

    bodyBuffer = Buffer.concat(chunks);
  }

  if (bodyBuffer.length > MAX_BODY_SIZE) {
    throw createHttpError('Request body too large', 413);
  }

  const rawBody = bodyBuffer.toString('utf8').replace(/^\uFEFF/, '');

  if (!rawBody.trim()) {
    throw createHttpError('Request body is required', 400);
  }

  try {
    return JSON.parse(rawBody);
  } catch {
    throw createHttpError('Invalid JSON', 400);
  }
}

function hashVerificationCode(requestId, code, secret) {
  return createHmac('sha256', secret)
    .update(`${requestId}:${code}`)
    .digest('hex');
}

function hashDownloadToken(requestId, token, secret) {
  return createHmac('sha256', secret)
    .update(`download:${requestId}:${token}`)
    .digest('hex');
}

async function logSecurityEvent(supabase, requestId, eventType) {
  const { error } = await supabase
    .from('cv_security_events')
    .insert({
      request_id: requestId,
      event_type: eventType
    });

  if (error) {
    console.error(
      `Could not record ${eventType} security event:`,
      error.message
    );
  }
}

export default async function handler(req, res) {
  setSecurityHeaders(res);

  if (!handleCvCors(req, res)) {
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');

    return res.status(405).json({
      status: 'error',
      message: 'Method not allowed'
    });
  }

  const contentType = req.headers['content-type'] || '';

  if (!contentType.toLowerCase().includes('application/json')) {
    return res.status(415).json({
      status: 'error',
      message: 'Content-Type must be application/json'
    });
  }

  let body;

  try {
    body = await parseRequestBody(req);
  } catch (error) {
    if (error.statusCode === 413) {
      return res.status(413).json({
        status: 'error',
        message: 'Request body is too large'
      });
    }

    console.error('Verification request parsing failed:', error.message);

    return res.status(400).json({
      status: 'error',
      message: 'Invalid JSON request body'
    });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid JSON request body'
    });
  }

  const requestId = cleanString(body.requestId);
  const code = cleanString(body.code);

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId) ||
    !/^[0-9]{6}$/.test(code)
  ) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid verification details'
    });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const otpSecret = process.env.OTP_HASH_SECRET;

  if (!supabaseUrl || !supabaseKey || !otpSecret) {
    console.error('Verification service configuration is incomplete');

    return res.status(500).json({
      status: 'error',
      message: 'Verification service is temporarily unavailable'
    });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });

    const submittedHash = hashVerificationCode(
      requestId,
      code,
      otpSecret
    );

    const downloadToken = randomBytes(32).toString('hex');

    const downloadTokenHash = hashDownloadToken(
      requestId,
      downloadToken,
      otpSecret
    );

    const downloadExpiresAt = new Date(
      Date.now() + DOWNLOAD_EXPIRY_MINUTES * 60 * 1000
    ).toISOString();

    // Verify the OTP and authorize the download atomically.
    const { data: verified, error } = await supabase.rpc(
      'complete_cv_verification',
      {
        p_request_id: requestId,
        p_submitted_code_hash: submittedHash,
        p_download_token_hash: downloadTokenHash,
        p_download_expires_at: downloadExpiresAt
      }
    );

    if (error) {
      console.error(
        'Atomic verification operation failed:',
        error.message
      );

      return res.status(500).json({
        status: 'error',
        message: 'Unable to verify the code right now'
      });
    }

    if (verified !== true) {
      await logSecurityEvent(
        supabase,
        requestId,
        'verification_failed'
      );

      return res.status(400).json({
        status: 'error',
        message: 'The verification code is incorrect, expired, or the request can no longer be verified'
      });
    }

    await logSecurityEvent(
      supabase,
      requestId,
      'verification_success'
    );

    return res.status(200).json({
      status: 'success',
      message: 'Email verification successful',
      requestId,
      downloadToken,
      downloadExpiresInMinutes: DOWNLOAD_EXPIRY_MINUTES
    });

  } catch (error) {
    console.error('Verification endpoint error:', error.message);

    return res.status(500).json({
      status: 'error',
      message: 'An unexpected verification error occurred'
    });
  }
}
