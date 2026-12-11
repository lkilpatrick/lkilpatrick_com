import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";

admin.initializeApp();

const mailgunApiKey = defineSecret("MAILGUN_API_KEY");

const MAILGUN_DOMAIN = "pitterpatterdiving.com";
const TO_EMAIL = "luke@lukek.ca";
const FROM_EMAIL = `luke@${MAILGUN_DOMAIN}`;
const MAILGUN_URL = `https://api.mailgun.net/v3/${MAILGUN_DOMAIN}/messages`;

const MAX_NAME = 200;
const MAX_EMAIL = 320;
const MAX_MESSAGE = 10000;
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// For values placed in email headers (From display name, Subject): drop line
// breaks and the characters that delimit an address.
function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n<>"]/g, " ").replace(/\s+/g, " ").trim();
}

export const sendContactEmail = onRequest({ secrets: [mailgunApiKey], invoker: "public" }, async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const raw = (req.body ?? {}) as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  if (!name || !email || !message) {
    res.status(400).json({ error: "Missing required fields: name, email, message" });
    return;
  }

  if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
    res.status(400).json({ error: "One or more fields are too long" });
    return;
  }

  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: "Invalid email address" });
    return;
  }

  const headerName = sanitizeHeader(name) || "Someone";
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br/>");

  try {
    const auth = Buffer.from(`api:${mailgunApiKey.value().trim()}`).toString("base64");

    const body = new URLSearchParams({
      from: `"${headerName} via lkilpatrick.com" <${FROM_EMAIL}>`,
      to: TO_EMAIL,
      "h:Reply-To": email,
      subject: `New contact from ${headerName}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p><br/><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
    });

    const response = await fetch(MAILGUN_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Mailgun error:", response.status, text);
      res.status(500).json({ error: "Failed to send email" });
      return;
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Mailgun fetch error:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});
