// Contact form: emails Marisol, Reply-To the person writing. Same Resend setup as the GPM site.
// Needs RESEND_API_KEY in Vercel. Without it the form tells people to email her instead.
const TO = process.env.CONTACT_TO || 'forresterfields25@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Forrester Fields Website <hello@luziq.ai>';
const OURS = /^https:\/\/((www\.)?forresterfields\.com|forrester-fields[a-z0-9-]*\.vercel\.app)$/;
const EMAIL = /^[^\s@<>]{1,64}@[^\s@<>]{1,190}\.[a-z]{2,24}$/i;
const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, n);
const hits = new Map(); // soft per-instance rate limit
function allow(id, max, ms) {
  const t = Date.now(), recent = (hits.get(id) || []).filter((x) => t - x < ms);
  if (recent.length >= max) return false;
  recent.push(t); hits.set(id, recent);
  if (hits.size > 2000) hits.delete(hits.keys().next().value);
  return true;
}
export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });
  if (!OURS.test(String(req.headers?.origin || ''))) return res.status(403).json({ ok: false, error: 'Please use the form on our website.' });
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'off' });
  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch { b = null; }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'Please fill in the form.' });
  if (clean(b.website, 50)) return res.status(200).json({ ok: true }); // honeypot
  const name = clean(b.name, 80).replace(/\s+/g, ' '), email = clean(b.email, 254), date = clean(b.date, 60), message = clean(b.message, 3000);
  if (!name || !message) return res.status(400).json({ ok: false, error: 'Please add your name and a message.' });
  if (!EMAIL.test(email)) return res.status(400).json({ ok: false, error: 'That email address does not look right.' });
  const ip = String(req.headers?.['x-real-ip'] || req.headers?.['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (!allow(ip, 5, 600_000)) return res.status(429).json({ ok: false, error: 'Please try again in a few minutes.' });
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: `Website message from ${name}`, text: `Name: ${name}\nEmail: ${email}\nDate: ${date || 'not given'}\n\n${message}\n\nSent from the form on forresterfields.com. Reply to this email to answer ${name}.` }),
      signal: AbortSignal.timeout(12000),
    });
    return r.ok ? res.status(200).json({ ok: true }) : res.status(502).json({ ok: false, error: 'send failed' });
  } catch { return res.status(502).json({ ok: false, error: 'send failed' }); }
}
