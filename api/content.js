const { kv, verify, URL_ } = require('./_lib');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    if (!URL_) return res.status(200).json(null);
    try { const v = await kv(['GET', 'content']); return res.status(200).json(v ? JSON.parse(v) : null); }
    catch (e) { return res.status(200).json(null); }
  }
  if (req.method === 'PUT') {
    const t = (req.headers.authorization || '').replace('Bearer ', '');
    if (!verify(t)) return res.status(401).json({ error: 'Session expired. Please log in again.' });
    if (!URL_) return res.status(500).json({ error: 'Database is not connected yet (see README).' });
    const s = JSON.stringify(req.body || {});
    if (s.length > 900000) return res.status(413).json({ error: 'Content too large (use a smaller photo).' });
    await kv(['SET', 'content', s]);
    return res.status(200).json({ ok: true });
  }
  res.status(405).end();
};
