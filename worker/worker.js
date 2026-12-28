// Cloudflare Worker "tedxki-forms": contact forms and newsletter sign-ups.
// Deployed at https://tedxki-forms.tedxki.workers.dev. Paste this file into the Worker editor to update it.
//
// Settings (Worker > Settings > Variables and Secrets):
//   ALLOWED_ORIGINS      sites allowed to post, comma separated (first one is linked from the newsletter pages)
//   FROM_EMAIL           sender, e.g. TEDxKI <noreply@tedxki.com>
//   TO_EMAIL             fallback inbox; TO_EXECUTIVE, TO_SPEAKER, TO_MARKETING, TO_FINANCE, TO_LOGISTICS per team
//   RESEND_API_KEY       secret, needs "Full access" for the newsletter (contacts)
//   TURNSTILE_SECRET     secret, spam check
//   RESEND_SEGMENT_ID    the Resend segment (list) newsletter subscribers are added to
//   NEWSLETTER_SECRET    secret, any long random text; signs the confirmation links

const UPLOAD_LIMITS = {
  maxFiles: 3,
  maxSize: 5 * 1024 * 1024,
  types: ['application/pdf', 'image/jpeg', 'image/png'],
};

const CONFIRM_DAYS = 7;

const TEAMS = {
  executive: 'Executive',
  speaker: 'Speaker',
  marketing: 'Marketing',
  finance: 'Finance',
  logistics: 'Logistics',
};

const FIELD_LABELS = {
  name: 'Name',
  email: 'Email',
  organisation: 'Organisation',
  phone: 'Phone',
  link: 'LinkedIn or website',
  role: 'What they do',
  topic: 'Topic',
  level: 'Support level',
  talk_title: 'Talk title',
  message: 'Message',
  why: 'Why this idea, and why them',
  video: 'Video of them speaking',
  consent: 'Consent',
};

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((value) => value.trim());
    const cors = allowed.includes(origin) ? origin : allowed[0];
    const url = new URL(request.url);

    // Opened from the confirmation email, so it has no site Origin.
    if (url.pathname === '/confirm') return confirmSubscription(request, url, env, allowed[0]);

    if (request.method === 'OPTIONS') return reply(null, 204, cors);
    if (request.method !== 'POST') return reply({ ok: false, error: 'Method not allowed' }, 405, cors);
    if (!allowed.includes(origin)) return reply({ ok: false, error: 'Origin not allowed' }, 403, cors);

    try {
      const form = await request.formData();
      if (form.get('_honey')) return reply({ ok: true }, 200, cors);

      const human = await verifyCaptcha(form.get('cf-turnstile-response'), request, env);
      if (!human) return reply({ ok: false, error: 'Spam check failed' }, 400, cors);

      if (form.get('form') === 'newsletter') {
        const email = String(form.get('email') || '').trim().toLowerCase();
        if (!isEmail(email)) return reply({ ok: false, error: 'Invalid email' }, 400, cors);
        await sendConfirmation(env, email, url.origin);
        return reply({ ok: true }, 200, cors);
      }

      const fields = readFields(form);
      if (!fields.name || !isEmail(fields.email) || !fields.message) {
        return reply({ ok: false, error: 'Missing name, email or message' }, 400, cors);
      }

      const attachments = await readFiles(form.getAll('attachments'));
      const team = TEAMS[form.get('team')] ? form.get('team') : 'executive';
      const subject = `[${TEAMS[team]}] ${String(form.get('subject') || `Website message from ${fields.name}`)}`.slice(0, 150);

      await sendEmail(env, { to: recipients(env, team), fields, subject, attachments });
      return reply({ ok: true }, 200, cors);
    } catch (error) {
      return reply({ ok: false, error: error.message }, 400, cors);
    }
  },
};

function reply(body, status, origin) {
  return new Response(body ? JSON.stringify(body) : null, {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Accept',
      Vary: 'Origin',
    },
  });
}

async function verifyCaptcha(token, request, env) {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token) return false;

  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  body.append('remoteip', request.headers.get('CF-Connecting-IP') || '');

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const result = await response.json();
  return result.success === true;
}

function readFields(form) {
  return Object.fromEntries(
    Object.keys(FIELD_LABELS)
      .map((key) => [key, String(form.get(key) || '').trim().slice(0, 5000)])
      .filter(([, value]) => value),
  );
}

function recipients(env, team) {
  const list = env[`TO_${team.toUpperCase()}`] || env.TO_EMAIL;
  return list.split(',').map((value) => value.trim()).filter(Boolean);
}

function isEmail(value = '') {
  return value.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function readFiles(files) {
  const real = files.filter((file) => typeof file === 'object' && file.size > 0);
  if (real.length > UPLOAD_LIMITS.maxFiles) throw new Error(`Up to ${UPLOAD_LIMITS.maxFiles} files`);

  return Promise.all(real.map(async (file) => {
    if (!UPLOAD_LIMITS.types.includes(file.type)) throw new Error(`${file.name} is not a PDF, JPG or PNG`);
    if (file.size > UPLOAD_LIMITS.maxSize) throw new Error(`${file.name} is too large`);
    return { filename: file.name, content: toBase64(await file.arrayBuffer()) };
  }));
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

async function sendEmail(env, { to, fields, subject, attachments }) {
  const rows = Object.entries(fields).map(([key, value]) => [FIELD_LABELS[key], value]);
  const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n\n');
  const html = `<table cellpadding="8" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([label, value]) => `<tr><th align="left" valign="top">${label}</th><td>${escapeHtml(value).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.FROM_EMAIL,
      to,
      reply_to: fields.email,
      subject,
      text,
      html,
      attachments,
    }),
  });

  if (!response.ok) throw new Error('Email could not be sent');
}

/* Newsletter: double opt-in. The link carries a signed (email, time) pair, so nothing is stored until people confirm. */

async function resend(env, path, body) {
  const response = await fetch(`https://api.resend.com${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Resend ${path.split('/')[1]} failed (${response.status})`);
}

async function signingKey(env) {
  if (!env.NEWSLETTER_SECRET) throw new Error('NEWSLETTER_SECRET is not set');
  const secret = new TextEncoder().encode(env.NEWSLETTER_SECRET);
  return crypto.subtle.importKey('raw', secret, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function sign(env, email, time) {
  const signature = await crypto.subtle.sign('HMAC', await signingKey(env), new TextEncoder().encode(`${email}|${time}`));
  return btoa(String.fromCharCode(...new Uint8Array(signature))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function isSigned(env, email, time, signature) {
  try {
    const bytes = Uint8Array.from(atob(signature.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));
    return await crypto.subtle.verify('HMAC', await signingKey(env), bytes, new TextEncoder().encode(`${email}|${time}`));
  } catch {
    return false;
  }
}

async function sendConfirmation(env, email, workerOrigin) {
  const time = Date.now();
  const link = `${workerOrigin}/confirm?${new URLSearchParams({ e: email, t: time, s: await sign(env, email, time) })}`;
  await resend(env, '/emails', {
    from: env.FROM_EMAIL,
    to: [email],
    subject: 'Confirm your TEDxKI newsletter subscription',
    text: `Hi!\n\nPlease confirm that you want news from TEDxKI by opening this link:\n${link}\n\nThe link works for ${CONFIRM_DAYS} days. If you did not sign up, ignore this email and nothing will happen.`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5"><p>Hi!</p><p>Please confirm that you want news from TEDxKI.</p><p><a href="${escapeHtml(link)}" style="display:inline-block;padding:10px 18px;background:#e62b1e;color:#fff;text-decoration:none;border-radius:999px">Confirm my subscription</a></p><p style="color:#666">The link works for ${CONFIRM_DAYS} days. If you did not sign up, ignore this email and nothing will happen.</p></div>`,
  });
}

async function confirmSubscription(request, url, env, site) {
  const email = (url.searchParams.get('e') || '').toLowerCase();
  const time = Number(url.searchParams.get('t'));
  const fresh = Date.now() - time < CONFIRM_DAYS * 864e5;
  const valid = isEmail(email) && fresh && await isSigned(env, email, time, url.searchParams.get('s') || '');
  if (!valid) return page(site, 'This link has expired or is not valid. Please sign up again on our website.', 400);

  // Mail scanners open links on their own, so opening the link only shows the button; the click subscribes.
  if (request.method !== 'POST') return page(site, `Confirm that ${email} should get news from TEDxKI.`, 200, url.search);

  try {
    // Creating fails if the contact already exists; adding it to the segment still works then.
    // shortcut: someone who unsubscribed from all emails stays unsubscribed here, reset them in Resend if they ask
    await resend(env, '/contacts', { email, unsubscribed: false }).catch(() => {});
    await resend(env, `/contacts/${encodeURIComponent(email)}/segments/${encodeURIComponent(env.RESEND_SEGMENT_ID)}`);
  } catch {
    return page(site, 'Something went wrong on our side. Please open the link again later.', 500);
  }
  return page(site, 'You are subscribed. Thank you! You will hear from us when there is news.', 200);
}

function page(site, message, status, confirmQuery) {
  const button = confirmQuery
    ? `<form method="post" action="/confirm${escapeHtml(confirmQuery)}"><button style="font:inherit;padding:10px 18px;border:0;border-radius:999px;background:#e62b1e;color:#fff;cursor:pointer">Confirm subscription</button></form>`
    : '';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>TEDxKI newsletter</title></head>
<body style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;max-width:32rem;margin:4rem auto;padding:0 1rem"><h1 style="font-size:1.4rem">TEDxKI newsletter</h1><p>${escapeHtml(message)}</p>${button}<p><a href="${escapeHtml(site)}">Back to the TEDxKI website</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
