const crypto = require('crypto');
const { sign } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return res.status(500).json({ error: 'ADMIN_PASSWORD is not set on the server.' });
  const given = String((req.body || {}).password || '');
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(pw).digest();
  await new Promise((r) => setTimeout(r, 600));
  if (!crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'Wrong password.' });
  res.status(200).json({ token: sign(Date.now() + 12 * 3600 * 1000) });
};
