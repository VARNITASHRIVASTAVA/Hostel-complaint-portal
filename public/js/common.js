async function api(url, opts = {}) {
  const o = { credentials: 'same-origin', ...opts };
  if (opts.body && !(opts.body instanceof FormData)) {
    o.headers = { 'Content-Type': 'application/json' };
    o.body = JSON.stringify(opts.body);
  }
  const r = await fetch(url, o);
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const badge = s => `<span class="badge ${s.replace(' ', '')}">${s}</span>`;
const fmt = d => new Date(d).toLocaleString();
function show(id, text, ok) { const e = document.getElementById(id); e.textContent = text; e.className = 'msg ' + (ok ? 'ok' : 'err'); }
async function requireRole(role) {
  try {
    const u = await api('/api/auth/me');
    if (u.role !== role) { location = '/'; return null; }
    document.getElementById('who').textContent = u.name;
    return u;
  } catch { location = '/'; }
}
async function logout() { await api('/api/auth/logout', { method: 'POST' }); location = '/'; }
