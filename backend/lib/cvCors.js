const DEFAULT_ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

export function handleCvCors(req, res) {
  const origin = req.headers.origin;

  const configuredOrigins = (
    process.env.CV_ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS.join(',')
  )
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  res.setHeader('Vary', 'Origin');

  if (origin && !configuredOrigins.includes(origin)) {
    res.status(403).json({
      status: 'error',
      message: 'Origin not allowed',
    });

    return false;
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '600');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return false;
  }

  return true;
}