// Cloudflare Pages Function: receives the contact and newsletter forms.
//
// Spam layers (no puzzles for real people):
//   1. Honeypot: a hidden field people never see. Bots fill it; we drop those.
//   2. Timing: a form sent within 3 seconds of the page loading is a bot.
//   3. Cloudflare Turnstile: an invisible check, on when TURNSTILE_SECRET is set.
//   4. Content filter: drops link-stuffed messages and missing contact details.
//
// Settings (Cloudflare Pages → Settings → Variables and secrets):
//   RESEND_API_KEY   key from resend.com, used to email each lead
//   LEAD_TO          where leads go, e.g. team@bridgewellbrokers.com
//   LEAD_FROM        verified sender, e.g. "Bridgewell Website <website@bridgewellbrokers.com>"
//   TURNSTILE_SECRET secret key for the Turnstile widget (optional but recommended)

const looksLikeSpam = (text) => (text.match(/https?:\/\//gi) || []).length > 1 || /\b(seo|backlinks?|crypto|casino|loan offer)\b/i.test(text);
const clean = (v) => String(v ?? '').trim().slice(0, 4000);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function onRequestPost({ request, env }) {
  const form = await request.formData();
  const thanks = new URL('/thanks/', request.url).toString();
  const quietDrop = () => Response.redirect(thanks, 303); // bots see "success"

  // 1. Honeypot
  if (clean(form.get('company_website'))) return quietDrop();

  // 2. Timing
  const ts = Number(form.get('ts'));
  if (!ts || Date.now() - ts < 3000) return quietDrop();

  // 3. Turnstile
  if (env.TURNSTILE_SECRET) {
    const token = form.get('cf-turnstile-response');
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(token ?? ''), remoteip: request.headers.get('CF-Connecting-IP') ?? '' }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!check.success) return quietDrop();
  }

  const lead = {
    name: clean(form.get('name')),
    email: clean(form.get('email')),
    phone: clean(form.get('phone')),
    intent: clean(form.get('intent')),
    revenue: clean(form.get('revenue')),
    message: clean(form.get('message')),
    page: request.headers.get('Referer') ?? '',
  };

  // 4. Content filter
  if (!lead.email && !lead.phone) return quietDrop();
  if (looksLikeSpam(`${lead.name} ${lead.message}`)) return quietDrop();

  if (!env.RESEND_API_KEY || !env.LEAD_TO || !env.LEAD_FROM) {
    return new Response('Our form is being set up. Please email team@bridgewellbrokers.com directly.', { status: 503 });
  }

  const rows = Object.entries(lead).filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('');
  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM,
      to: [env.LEAD_TO],
      reply_to: lead.email || undefined,
      subject: `Website lead: ${lead.intent || 'Contact'} — ${lead.name || lead.email}`,
      html: `<table>${rows}</table>`,
    }),
  });
  if (!sent.ok) {
    return new Response('Sorry, your message did not go through. Please email team@bridgewellbrokers.com directly.', { status: 502 });
  }
  return Response.redirect(thanks, 303);
}
