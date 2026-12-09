const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const lines = (a) => (a || []).map((x) => String(x).trim()).filter(Boolean);
async function loadContent() {
  try { const r = await fetch('/api/content'); if (r.ok) { const j = await r.json(); if (j) return j; } } catch (e) {}
  return (await fetch('/default-content.json')).json();
}
