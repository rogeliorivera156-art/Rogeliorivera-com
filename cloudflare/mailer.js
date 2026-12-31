// Internal mailer Worker for rogeliojrivera.com.
// Called only through a Service Binding from the Pages project; workers.dev and preview URLs are disabled.
// Sends inquiry notifications to Roy's verified address through Cloudflare Email Service.

const TO = "rogeliorivera156@gmail.com";
const FROM = { email: "inquiries@rogeliojrivera.com", name: "rogeliojrivera.com" };

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
    let data;
    try {
      data = await request.json();
    } catch {
      return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
    }
    const rows = [
      ["Name", data.name],
      ["Business / Brand", data.business],
      ["Project type", data.needLabel || data.need],
      ["Phone or Email", data.contact],
      ["Note", data.note || "—"],
      ["Language", data.lang === "es" ? "Español" : "English"],
      ["Submitted", data.submittedAt],
      ["Inquiry ID", data.id],
    ];
    const subject = "New inquiry from rogeliojrivera.com: " + (data.name || "") + " · " + (data.business || "");
    const text = rows.map(([k, v]) => k + ": " + (v ?? "")).join("\n") + "\n\nSent from the contact form on rogeliojrivera.com";
    const html =
      '<div style="font-family:Arial,sans-serif;color:#0f221a"><h2 style="font-family:Georgia,serif;font-weight:normal">New inquiry from rogeliojrivera.com</h2>' +
      '<table cellpadding="8" style="border-collapse:collapse;font-size:15px">' +
      rows
        .map(
          ([k, v]) =>
            '<tr><td style="border:1px solid #d7d2c5;background:#f7f4ed"><strong>' +
            esc(k) +
            '</strong></td><td style="border:1px solid #d7d2c5;white-space:pre-wrap">' +
            esc(v) +
            "</td></tr>",
        )
        .join("") +
      "</table></div>";

    const message = { to: TO, from: FROM, subject, text, html };
    if (data.contactKind === "email" && typeof data.contact === "string") {
      message.replyTo = data.contact;
    }
    try {
      const result = await env.EMAIL.send(message);
      return Response.json({ ok: true, messageId: result && result.messageId ? result.messageId : null });
    } catch (error) {
      return Response.json(
        { ok: false, error: "send_failed", code: error && error.code ? error.code : null, message: String(error && error.message ? error.message : error).slice(0, 300) },
        { status: 502 },
      );
    }
  },
};
