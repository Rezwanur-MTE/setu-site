const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function kv(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOK }, body: JSON.stringify(cmd) });
  return (await r.json()).result;
}
const secret = () => process.env.TOKEN_SECRET || process.env.ADMIN_PASSWORD || '';
const mac = (e) => crypto.createHmac('sha256', secret()).update(String(e)).digest('hex');
const sign = (exp) => exp + '.' + mac(exp);
function verify(t) {
  if (!t || !secret()) return false;
  const [e, h] = t.split('.');
  if (!e || !h || Date.now() > +e) return false;
  const ex = mac(e);
  return h.length === ex.length && crypto.timingSafeEqual(Buffer.from(h), Buffer.from(ex));
}
module.exports = { kv, sign, verify, URL_ };
