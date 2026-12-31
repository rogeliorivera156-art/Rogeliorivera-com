// Cloudflare Pages advanced-mode worker for rogeliojrivera.com
// Handles POST /api/inquiries: stores every valid inquiry in Workers KV (INQUIRIES),
// emails it to Roy through Cloudflare Email Service (via the MAILER service binding),
// then falls through to the static assets for everything else.

const TO_EMAIL = "rogeliorivera156@gmail.com";
const NEED_IDS = ["refresh", "booking", "ecommerce", "app", "marketing"];
const NEED_LABELS = {
  refresh: "Website Refresh",
  booking: "Website + Booking",
  ecommerce: "E-Commerce",
  app: "Custom Web App",
  marketing: "Marketing & Ads",
};
const ALLOWED_ORIGINS = new Set([
  "https://rogeliojrivera.com",
  "https://www.rogeliojrivera.com",
  "https://rogeliojrivera.pages.dev",
]);

const hits = new Map();

function limited(key, max, windowMs) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((time) => now - time < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

// Server-side rate limit: 5 submissions per IP per 10 minutes, stored in Workers KV (RATE_LIMIT binding).
async function limitedShared(env, ip, max, windowMs) {
  const memLimited = limited("post:" + ip, max, windowMs);
  if (!env || !env.RATE_LIMIT) return memLimited;
  try {
    const bucket = Math.floor(Date.now() / windowMs);
    const key = "inquiry:" + ip + ":" + bucket;
    const count = Number(await env.RATE_LIMIT.get(key)) || 0;
    if (count >= max) return true;
    await env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: Math.max(60, Math.ceil(windowMs / 1000)) });
    return memLimited;
  } catch {
    return memLimited;
  }
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]+$/;

function contactKind(value) {
  const v = value.trim();
  if (!v) return null;
  if (v.includes("@")) return EMAIL_RE.test(v) ? "email" : null;
  if (!PHONE_RE.test(v)) return null;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 ? "phone" : null;
}

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extra,
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function readBody(request) {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    return { data: await request.json(), native: false };
  }
  if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
    const form = await request.formData();
    const data = {};
    for (const [key, value] of form.entries()) data[key] = typeof value === "string" ? value : "";
    return { data, native: true };
  }
  throw new Error("unsupported");
}

function nativePage(ok, lang) {
  const es = lang === "es";
  const title = ok
    ? es ? "Consulta recibida." : "Inquiry received."
    : es ? "No se pudo enviar tu consulta." : "Your inquiry couldn't be sent.";
  const body = ok
    ? es
      ? "Gracias. Te contactaré al teléfono o correo que compartiste."
      : "Thank you. I will follow up at the phone or email you shared."
    : es
      ? "Inténtalo de nuevo o escríbeme directamente a " + TO_EMAIL + "."
      : "Please try again, or email me directly at " + TO_EMAIL + ".";
  const html = `<!doctype html><html lang="${es ? "es" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)} · Rogelio J. Rivera</title><link rel="icon" href="/favicon.ico"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#10281e;color:#f7f4ed;font-family:system-ui,sans-serif;padding:24px}main{max-width:520px}h1{font-family:Georgia,serif;font-weight:400;font-size:2.4rem;margin:0 0 12px}a{color:#c9a96a}</style></head><body><main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(body)}</p><p><a href="/#contact">← ${es ? "Volver al sitio" : "Back to the site"}</a></p></main></body></html>`;
  return new Response(html, {
    status: ok ? 200 : 502,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

async function handleInquiry(request, env) {
  if (request.method === "GET" || request.method === "HEAD") {
    // No public inquiry listing. Kept for compatibility with the old owner preview fetch.
    return json({ inquiries: [] });
  }
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405, { allow: "POST" });
  }

  const origin = request.headers.get("origin");
  if (origin && !ALLOWED_ORIGINS.has(origin) && !/^https:\/\/[a-z0-9-]+\.rogeliojrivera\.pages\.dev$/.test(origin)) {
    return json({ ok: false, error: "forbidden" }, 403);
  }

  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (await limitedShared(env, ip, 5, 10 * 60 * 1000)) {
    return json({ ok: false, error: "rate_limited" }, 429, { "retry-after": "600" });
  }

  let parsed;
  try {
    parsed = await readBody(request);
  } catch {
    return json({ ok: false, error: "invalid_body" }, 400);
  }
  const body = parsed.data && typeof parsed.data === "object" ? parsed.data : {};
  const lang = body.lang === "es" ? "es" : "en";
  const reply = (payload, status) => (parsed.native ? nativePage(Boolean(payload.ok), lang) : json(payload, status));

  // Honeypot: bots that fill the hidden "company" field get a silent success and nothing is sent.
  if (clean(body.company, 80)) {
    return reply({ ok: true }, 200);
  }

  const name = clean(body.name, 80);
  const business = clean(body.business, 120);
  const need = clean(body.need, 40);
  const contact = clean(body.contact, 120);
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";

  if (!name || !business || !contact || !NEED_IDS.includes(need)) {
    return parsed.native ? nativePage(false, lang) : json({ ok: false, error: "invalid" }, 400);
  }
  const kind = contactKind(contact);
  if (!kind) {
    return parsed.native ? nativePage(false, lang) : json({ ok: false, error: "invalid_contact" }, 400);
  }

  const now = new Date();
  const submittedAt = now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }) + " PT";
  const id = now.toISOString().replace(/[:.]/g, "-") + "-" + crypto.randomUUID().slice(0, 8);
  const inquiry = {
    id,
    receivedAt: now.toISOString(),
    submittedAt,
    name,
    business,
    need,
    needLabel: NEED_LABELS[need] || need,
    contact,
    contactKind: kind,
    note,
    lang,
    emailStatus: "pending",
  };

  // 1) Persist first, so a lead is never lost even if email delivery fails.
  let stored = false;
  if (env && env.INQUIRIES) {
    try {
      await env.INQUIRIES.put("inquiry:" + id, JSON.stringify(inquiry));
      stored = true;
    } catch (error) {
      console.log("inquiry store failed:", String(error));
    }
  }

  // 2) Email notification through Cloudflare Email Service.
  let emailed = false;
  let messageId = null;
  let detail = "";
  if (env && env.MAILER) {
    try {
      const res = await env.MAILER.fetch("https://mailer.internal/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const result = await res.json().catch(() => null);
      emailed = res.ok && Boolean(result && result.ok);
      messageId = result && result.messageId ? result.messageId : null;
      if (!emailed) detail = res.status + " " + JSON.stringify(result).slice(0, 300);
    } catch (error) {
      detail = String(error);
    }
  } else {
    detail = "MAILER binding missing";
  }

  if (stored) {
    try {
      await env.INQUIRIES.put(
        "inquiry:" + id,
        JSON.stringify({ ...inquiry, emailStatus: emailed ? "sent" : "failed", messageId, emailError: emailed ? undefined : detail }),
      );
    } catch (error) {
      console.log("inquiry status update failed:", String(error));
    }
  }

  if (!emailed) console.log("inquiry email failed:", detail);

  // Success if the lead is safely stored or the email went out. Only a total failure returns an error.
  if (stored || emailed) {
    return reply({ ok: true, stored, emailed }, 200);
  }
  return reply({ ok: false, error: "delivery_failed" }, 502);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/inquiries" || url.pathname === "/api/inquiries/") {
      return handleInquiry(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
