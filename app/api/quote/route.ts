import { Resend } from "resend";
import { COLLECTION_OPTIONS, readFields, validate } from "@/lib/quote";
import { EMAIL, PHONE } from "@/lib/site";

export const maxDuration = 30;

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return json({ ok: false, message: "We couldn't read your enquiry. If you attached a file, it may be too large (max 4 MB)." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (String(fd.get("website") ?? "").trim() !== "") {
    return json({ ok: true });
  }

  const fields = readFields(fd);
  const fileEntry = fd.get("attachment");
  const file = fileEntry instanceof File && fileEntry.size > 0 ? fileEntry : null;
  const errors = validate(fields, file);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, message: "Please check the highlighted fields.", errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[quote] RESEND_API_KEY or QUOTE_TO_EMAIL is not set; enquiry not sent.");
    return json(
      {
        ok: false,
        message: `Our online form isn't available right now. Please call us on ${PHONE.display} or email ${EMAIL} and we'll be happy to help.`,
      },
      503,
    );
  }

  const from = process.env.QUOTE_FROM_EMAIL || "Rocoflex Website <onboarding@resend.dev>";
  const collections =
    fields.collections
      .map((v) => COLLECTION_OPTIONS.find((o) => o.value === v)?.label ?? v)
      .join(", ") || "Not specified";

  const rows: [string, string][] = [
    ["Full name", fields.fullName],
    ["Company", fields.company],
    ["Email", fields.email],
    ["Phone", fields.phone],
    ["Country", fields.country],
    ["Collection(s)", collections],
    ["Product name/code", fields.product],
    ["Quantity", fields.quantity],
    ["Required delivery date", fields.deliveryDate],
    ["Branding/printing needed", fields.branding ? (fields.branding === "yes" ? "Yes" : "No") : ""],
    ["Attachment", file ? `${file.name} (${Math.round(file.size / 1024)} KB)` : ""],
  ];

  const text =
    rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n") + `\n\nMessage:\n${fields.message}\n`;
  const html = `
    <h2 style="font-family:Georgia,serif">New quote request</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="color:#666;vertical-align:top">${esc(k)}</td><td>${esc(v || "-")}</td></tr>`,
        )
        .join("")}
    </table>
    <h3 style="font-family:Georgia,serif">Message</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(fields.message)}</p>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: fields.email,
      subject: `Quote request: ${fields.fullName}${fields.company ? ` (${fields.company})` : ""}, ${fields.country}`,
      text,
      html,
      attachments: file
        ? [{ filename: file.name, content: Buffer.from(await file.arrayBuffer()), contentType: file.type || undefined }]
        : undefined,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (err) {
    console.error("[quote] sending failed:", err);
    return json(
      {
        ok: false,
        message: `Sorry, something went wrong sending your enquiry. Please try again, or call ${PHONE.display}.`,
      },
      502,
    );
  }

  return json({ ok: true });
}
