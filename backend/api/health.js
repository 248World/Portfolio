
export default function handler(req, res) {
  res.status(200).json({
    status: "ok",
    message: "Portfolio CV backend is running",
    timestamp: new Date().toISOString()
  });
}
