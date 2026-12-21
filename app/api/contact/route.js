import { promises as fs } from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value) {
  return typeof value === "string" ? value.trim() : "";
}

function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlEmail({ referenceId, name, email, subject, message, receivedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const safeRef = escapeHtml(referenceId);
  const safeTime = escapeHtml(receivedAt);

  return `
    <div style="margin:0;padding:24px;background-color:#0f0e0c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f4efe6;">
      <div style="max-width:600px;margin:0 auto;background-color:#1a1815;border:1px solid #34302a;border-radius:16px;overflow:hidden;">
        <div style="padding:20px 24px;border-bottom:1px solid #34302a;background-color:#151310;">
          <p style="margin:0;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#ffb454;font-weight:700;">
            Portfolio Contact Inquiry
          </p>
          <h2 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#f4efe6;">
            ${safeSubject}
          </h2>
        </div>
        <div style="padding:24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:6px 0;color:#a8a095;width:110px;">From</td>
              <td style="padding:6px 0;color:#f4efe6;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#a8a095;">Email</td>
              <td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#ffb454;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#a8a095;">Reference</td>
              <td style="padding:6px 0;font-family:monospace;color:#f4efe6;">${safeRef}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#a8a095;">Received</td>
              <td style="padding:6px 0;color:#a8a095;font-size:12px;">${safeTime}</td>
            </tr>
          </table>
          <div style="margin-top:20px;padding:16px;border:1px solid #34302a;border-radius:12px;background-color:#151310;font-size:14px;line-height:1.65;color:#f4efe6;">
            ${safeMessage}
          </div>
          <p style="margin:18px 0 0;font-size:12px;color:#a8a095;">
            Tip: Click <strong style="color:#f4efe6;">Reply</strong> directly to respond to ${safeName}.
          </p>
        </div>
      </div>
    </div>
  `.trim();
}

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Reject automated bot submissions silently via honeypot field
    if (sanitize(body?.website).length > 0) {
      return Response.json(
        {
          message: "Thank you! Your message has been received.",
          referenceId: "MSG-ACCEPTED",
        },
        { status: 200 }
      );
    }

    const name = sanitize(body?.name);
    const email = sanitize(body?.email);
    const subject = sanitize(body?.subject);
    const message = sanitize(body?.message);

    const errors = {};
    if (name.length < 2 || name.length > 120) {
      errors.name = "Full name must be between 2 and 120 characters.";
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      errors.email = "Please provide a valid email address.";
    }
    if (subject.length < 3 || subject.length > 200) {
      errors.subject = "Subject must be between 3 and 200 characters.";
    }
    if (message.length < 10 || message.length > 4000) {
      errors.message = "Message must be between 10 and 4000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return Response.json(
        {
          message: "Please fix the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const smtpUser = sanitize(process.env.SMTP_USER);
    const smtpPass = sanitize(process.env.SMTP_PASS).replace(/\s+/g, "");
    const recipientEmail =
      sanitize(process.env.CONTACT_TO_EMAIL) || smtpUser || siteConfig.email;

    if (!smtpUser || !smtpPass) {
      return Response.json(
        {
          message:
            "Mail service is not configured yet. Set SMTP_USER and SMTP_PASS in your environment variables.",
        },
        { status: 503 }
      );
    }

    const smtpHost = sanitize(process.env.SMTP_HOST) || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const referenceId = `MSG-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const record = {
      referenceId,
      name,
      email,
      subject,
      message,
      receivedAt,
    };

    try {
      await transporter.sendMail({
        from: `"${sanitizeHeaderValue(siteConfig.name)} Portfolio" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: `"${sanitizeHeaderValue(name)}" <${sanitizeHeaderValue(email)}>`,
        subject: `[Portfolio] ${sanitizeHeaderValue(subject)}`,
        text: [
          `New message from ${name} (${email})`,
          `Reference: ${referenceId}`,
          `Received: ${receivedAt}`,
          "",
          message,
        ].join("\n"),
        html: buildHtmlEmail(record),
      });
    } catch (mailError) {
      console.error("Nodemailer send error:", mailError);
      return Response.json(
        {
          message:
            "Unable to send email through the mail server right now. Please verify SMTP credentials or contact directly via email.",
        },
        { status: 502 }
      );
    }

    // Persist locally when filesystem is writable (e.g. Node server / local dev)
    try {
      const storagePath = path.join(process.cwd(), "data", "submissions.json");
      let existing = [];
      try {
        const raw = await fs.readFile(storagePath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(
        storagePath,
        JSON.stringify(existing.slice(0, 100), null, 2),
        "utf8"
      );
    } catch {
      // Read-only serverless filesystems skip local disk write gracefully
    }

    return Response.json(
      {
        message:
          "Your message has been delivered. Thank you for reaching out — I will get back to you soon.",
        referenceId,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Unexpected contact route error:", err);
    return Response.json(
      {
        message: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
