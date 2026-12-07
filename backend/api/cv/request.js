import { handleCvCors } from '../../lib/cvCors.js';

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import {
  createHmac,
  randomInt,
  randomUUID
} from 'node:crypto';
import { isIP } from 'node:net';

export const config = {
  api: {
    bodyParser: false
  }
};

const allowedReasons = [
  'internship',
  'recruitment',
  'networking',
  'other'
];

const MAX_BODY_SIZE = 16 * 1024;
const OTP_EXPIRY_MINUTES = 10;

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

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };

    return entities[character];
  });
}

function parseJsonBody(rawBody) {
  const normalizedBody = rawBody.replace(/^\uFEFF/, '');

  if (!normalizedBody.trim()) {
    throw createHttpError('Request body is required', 400);
  }

  try {
    return JSON.parse(normalizedBody);
  } catch {
    throw createHttpError('Invalid JSON', 400);
  }
}

async function parseRequestBody(req) {
  const contentLength = req.headers['content-length'];

  if (
    typeof contentLength === 'string' &&
    /^\d+$/.test(contentLength) &&
    Number(contentLength) > MAX_BODY_SIZE
  ) {
    throw createHttpError('Request body too large', 413);
  }

  // Handle an already-parsed Buffer.
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_BODY_SIZE) {
      throw createHttpError('Request body too large', 413);
    }

    return parseJsonBody(req.body.toString('utf8'));
  }

  // Handle an already-parsed JSON string.
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_SIZE) {
      throw createHttpError('Request body too large', 413);
    }

    return parseJsonBody(req.body);
  }

  // Handle an object supplied by a body parser or test.
  // Measure its serialized UTF-8 size before accepting it.
  if (
    req.body &&
    typeof req.body === 'object'
  ) {
    let serializedBody;

    try {
      serializedBody = JSON.stringify(req.body);
    } catch {
      throw createHttpError('Invalid request body', 400);
    }

    if (
      typeof serializedBody !== 'string' ||
      Buffer.byteLength(serializedBody, 'utf8') > MAX_BODY_SIZE
    ) {
      throw createHttpError('Request body too large', 413);
    }

    return req.body;
  }

  // Read the raw request stream when no parsed body exists.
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

  const rawBody = Buffer.concat(chunks).toString('utf8');

  return parseJsonBody(rawBody);
}

function hashVerificationCode(requestId, code, secret) {
  return createHmac('sha256', secret)
    .update(`${requestId}:${code}`)
    .digest('hex');
}

function createFingerprint(value, scope, secret) {
  return createHmac('sha256', secret)
    .update(`${scope}:${value}`)
    .digest('hex');
}

async function expirePendingRequest(supabase, requestId) {
  const { error } = await supabase
    .from('cv_access_requests')
    .update({
      status: 'expired',
      verification_code_hash: null,
      verification_expires_at: null,
      verification_sent_at: null,
      updated_at: new Date().toISOString()
    })
    .eq('id', requestId)
    .eq('status', 'pending');

  if (error) {
    console.error('OTP cleanup failed:', error.message);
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

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = cleanString(process.env.CV_FROM_EMAIL);
  const otpSecret = process.env.OTP_HASH_SECRET;

  const testEmail = cleanString(process.env.CV_TEST_EMAIL)
    .toLowerCase();

  // Test mode is the safe default until a sending domain is verified.
  const emailMode = cleanString(
    process.env.CV_EMAIL_MODE || 'test'
  ).toLowerCase();

  // Never allow test mode to operate in a production deployment.
  const isProductionDeployment =
    process.env.NODE_ENV === 'production' ||
    process.env.VERCEL_ENV === 'production';

  if (emailMode === 'test' && isProductionDeployment) {
    console.error('CV test mode is disabled in production.');

    return res.status(500).json({
      status: 'error',
      message: 'Server configuration error'
    });
  }

  if (
    !supabaseUrl ||
    !supabaseKey ||
    !resendApiKey ||
    !fromEmail ||
    !otpSecret ||
    !['test', 'production'].includes(emailMode) ||
    (emailMode === 'test' && !testEmail)
  ) {
    console.error(
      'CV request rejected: server configuration is incomplete'
    );

    return res.status(500).json({
      status: 'error',
      message: 'Server configuration error'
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

    console.error(
      'CV request JSON parsing failed:',
      error.message
    );

    return res.status(400).json({
      status: 'error',
      message: 'Invalid JSON request body'
    });
  }

  try {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid request body'
      });
    }

    // Honeypot: reject submissions from automated bots.
    if (cleanString(body.website)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid request'
      });
    }

    const fullName = cleanString(body.fullName);
    const email = cleanString(body.email).toLowerCase();
    const company = cleanString(body.company);
    const reason = cleanString(body.reason);
    const consent = body.consent === true;

    if (fullName.length < 2 || fullName.length > 120) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid full name'
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.length > 160 || !emailPattern.test(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid email address'
      });
    }

    // Test mode only accepts the configured test inbox.
    // This prevents an OTP sent to your inbox from verifying
    // a different visitor's submitted email address.
    if (emailMode === 'test' && email !== testEmail) {
      return res.status(403).json({
        status: 'error',
        message: 'Test mode only accepts the configured test email address.'
      });
    }

    if (company.length < 2 || company.length > 160) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid company or organization'
      });
    }

    if (!allowedReasons.includes(reason)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please select a valid reason'
      });
    }

    if (!consent) {
      return res.status(400).json({
        status: 'error',
        message: 'Consent is required'
      });
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });

    const clientIp = cleanString(req.headers['x-real-ip']);

    if (!clientIp || !isIP(clientIp)) {
      console.error('CV request rejected: client IP unavailable');

      return res.status(503).json({
        status: 'error',
        message: 'Unable to process your request right now'
      });
    }

    const ipFingerprint = createFingerprint(
      clientIp,
      'ip',
      otpSecret
    );

    const emailFingerprint = createFingerprint(
      email,
      'email',
      otpSecret
    );

    // Check IP and email rate limits atomically in Supabase.
    const {
      data: rateLimitAllowed,
      error: rateLimitError
    } = await supabase.rpc('check_cv_request_rate_limit', {
      p_ip_fingerprint: ipFingerprint,
      p_email_fingerprint: emailFingerprint
    });

    if (rateLimitError) {
      console.error(
        'CV rate-limit check failed:',
        rateLimitError.message
      );

      return res.status(503).json({
        status: 'error',
        message: 'Unable to process your request right now'
      });
    }

    if (rateLimitAllowed !== true) {
      return res.status(429).json({
        status: 'error',
        message: 'Too many requests. Please try again later.'
      });
    }

    const resend = new Resend(resendApiKey);

    const verificationCode = randomInt(100000, 1000000).toString();
    const requestId = randomUUID();
    const now = new Date();

    const verificationCodeHash = hashVerificationCode(
      requestId,
      verificationCode,
      otpSecret
    );

    const expiresAt = new Date(
      now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000
    ).toISOString();

    // Store only the HMAC hash of the verification code.
    const { data, error } = await supabase
      .from('cv_access_requests')
      .insert({
        id: requestId,
        full_name: fullName,
        email,
        email_normalized: email,
        company,
        reason,
        consent_at: now.toISOString(),
        verification_code_hash: verificationCodeHash,
        verification_expires_at: expiresAt,
        verification_attempts: 0,
        verification_sent_at: now.toISOString(),
        resend_count: 0
      })
      .select('id')
      .single();

    if (error) {
      console.error('CV request database error:', error.message);

      return res.status(500).json({
        status: 'error',
        message: 'Unable to submit your request'
      });
    }

    const { error: eventError } = await supabase
      .from('cv_security_events')
      .insert({
        request_id: data.id,
        event_type: 'request_created'
      });

    if (eventError) {
      console.error(
        'Security event logging failed:',
        eventError.message
      );
    }

    // Test mode sends to your verified Resend inbox.
    // Production mode sends to the visitor's submitted email.
    // Production requires a verified sending domain in Resend.
    const recipientEmail = emailMode === 'test'
      ? testEmail
      : email;

    const safeName = escapeHtml(fullName);

    // Send a personal email in your own professional voice.
    let emailData = null;
    let emailError = null;

    try {
      const result = await resend.emails.send({
        from: fromEmail,
        to: [recipientEmail],

        subject: 'Your CV Request - Varney D. Fahnbulleh',

        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; line-height: 1.7; color: #333;">

            <h2 style="color: #1f2937;">
              Thank You for Your Interest in My Profile!
            </h2>

            <p>Hello ${safeName},</p>

            <p>
              Thank you for your interest in my professional profile
              and for requesting a copy of my CV.
            </p>

            <p>
              I'm glad to have the opportunity to share my background,
              skills, and experience with you.
            </p>

            <p>
              To proceed with your request, please use the
              verification code below:
            </p>

            <div style="padding: 20px; text-align: center; background: #f3f4f6; border-radius: 8px; font-size: 32px; font-weight: bold; letter-spacing: 8px;">
              ${verificationCode}
            </div>

            <p>
              This code is valid for ${OTP_EXPIRY_MINUTES} minutes.
            </p>

            <p>
              Once your email is verified, you'll be able to
              download my CV securely.
            </p>

            <p>
              Thank you for taking the time to learn more about my
              work. I appreciate your interest.
            </p>

            <p>
              Best regards,<br />
              <strong>Varney D. Fahnbulleh</strong><br />
              Full-Stack Web &amp; Mobile Developer
            </p>

          </div>
        `,

        text: `
Hello ${fullName},

Thank you for your interest in my professional profile and for requesting a copy of my CV.

I'm glad to have the opportunity to share my background, skills, and experience with you.

To proceed with your request, please use the verification code below:

${verificationCode}

This code is valid for ${OTP_EXPIRY_MINUTES} minutes.

Once your email is verified, you'll be able to download my CV securely.

Thank you for taking the time to learn more about my work. I appreciate your interest.

Best regards,

Varney D. Fahnbulleh
Full-Stack Web & Mobile Developer
        `
      });

      emailData = result.data;
      emailError = result.error;
    } catch (error) {
      emailError = error;
    }

    if (emailError) {
      console.error(
        'Verification email failed:',
        emailError.message
      );

      // Expire the pending request so an undelivered code cannot be used.
      await expirePendingRequest(supabase, data.id);

      return res.status(502).json({
        status: 'error',
        message: 'Unable to send the verification email'
      });
    }

    const { error: sentEventError } = await supabase
      .from('cv_security_events')
      .insert({
        request_id: data.id,
        event_type: 'verification_sent'
      });

    if (sentEventError) {
      console.error(
        'Verification event logging failed:',
        sentEventError.message
      );
    }

    return res.status(201).json({
      status: 'success',
      message: 'Your request was received. Check your email for the verification code.',
      requestId: data.id,
      expiresInMinutes: OTP_EXPIRY_MINUTES,
      emailId: emailData?.id || null
    });

  } catch (error) {
    console.error('CV request error:', error.message);

    return res.status(500).json({
      status: 'error',
      message: 'An unexpected error occurred'
    });
  }
}
