import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "info.finsocap@gmail.com";

import { createHash } from "node:crypto";
const attempts = new Map<string, number>();
const escape = (s: string) =>
  s.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const mobile = (s: string) => /^(?:\+?91)?[6-9]\d{9}$/.test(s.replace(/[ -]/g, ""));
const validEmail = (s: string) => /^[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(s);
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  res.setHeader("Cache-Control", "no-store");
  const body = req.body || {};
  const reject = () =>
    res.status(400).json({ ok: false, error: "Check your contact details and try again." });
  if (
    typeof body !== "object" ||
    body.website ||
    Object.values(body).some((v) => (typeof v === "string" ? v.length > 1000 : typeof v !== "boolean"))
  )
    return reject();
  const {
    name = "",
    phone = "",
    email = "",
    companyName = "",
    message = "",
    serviceName = "",
    source = "",
    identifier = "",
    reason = "",
    state = "",
    city = "",
    landing = "",
    serviceId = "",
    channel = "",
    campaign = "",
  } = body;
  const deletion = source === "ACCOUNT_DELETION";
  const direct = source === "WEBSITE_DIRECT_CLIENT";
  if (
    [
      name,
      phone,
      email,
      companyName,
      message,
      serviceName,
      source,
      identifier,
      reason,
      state,
      city,
      landing,
      serviceId,
      channel,
      campaign,
    ].some((v) => typeof v !== "string")
  )
    return reject();
  if (deletion ? !validEmail(identifier.trim()) && !mobile(identifier) : !name.trim() || !mobile(phone))
    return reject();
  if (
    /[\r\n]/.test(name + phone + email + identifier) ||
    (email && !validEmail(email.trim())) ||
    (direct &&
      (!email ||
        !city.trim() ||
        body.consent !== true ||
        !serviceId ||
        !/^\/services\/[a-z0-9-]+\/[a-z0-9-]+$/.test(landing)))
  )
    return reject();
  const now = Date.now();
  for (const [k, expires] of attempts) if (expires < now) attempts.delete(k);
  const key = createHash("sha256")
    .update([source, phone.replace(/\D/g, ""), identifier, serviceId].join("|"))
    .digest("hex");
  if (attempts.has(key) || attempts.size > 5000)
    return res.status(429).json({ ok: false, error: "Please wait a minute before sending another request." });
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (!smtpUser || !smtpPass) {
    return res.status(500).json({
      ok: false,
      error: "Email service is temporarily unavailable.",
    });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  attempts.set(key, now + 60000);
  if (deletion) {
    try {
      await transporter.sendMail({
        from: smtpUser,
        to: "support@finsocap.com",
        subject: "Finsocap account deletion request for verification",
        text: "Verify the account owner before processing.\nAccount: " + identifier + "\nReason: " + reason,
      });
      return res.status(200).json({ ok: true });
    } catch {
      attempts.delete(key);
      return res.status(502).json({ ok: false });
    }
  }
  const safeName = escape(name),
    safePhone = escape(phone),
    safeEmail = email.trim();
  const safeCompany = escape(companyName),
    safeMessage = escape(message),
    safeService = escape(serviceName) || "General Partner Inquiry",
    safeSource = escape(source) || "Website";
  const details = direct
    ? "<p>" +
      escape(
        [city, state, serviceId, landing, channel, campaign, new Date().toISOString()]
          .filter(Boolean)
          .join(" · "),
      ) +
      "</p>"
    : "";
  const adminHtml = `
    <div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
        <div style="background:linear-gradient(135deg,#070B1A,#1e3a8a);padding:24px;color:#ffffff;">
          <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#14B8A6;font-weight:700;">Finsocap Partner Lead</p>
          <h2 style="margin:6px 0 0;font-size:20px;">New Callback / Contact Inquiry</h2>
        </div>
        <div style="padding:24px;color:#0f172a;font-size:14px;line-height:1.6;">
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Mobile:</strong> ${safePhone}</p>
          ${safeEmail ? `<p><strong>Email:</strong> ${escape(safeEmail)}</p>` : ""}
          ${safeCompany ? `<p><strong>Company / Organisation:</strong> ${safeCompany}</p>` : ""}
          <p><strong>Service / Topic:</strong> ${safeService}</p>
          <p><strong>Source:</strong> ${safeSource}</p>${details}
          ${safeMessage ? `<p><strong>Message:</strong><br/>${safeMessage}</p>` : ""}
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Finsocap Website" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: safeEmail || undefined,
      subject: `New Finsocap Lead: ${safeName} (${safePhone})`,
      html: adminHtml,
    });

    if (safeEmail) {
      const userHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
        <body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:24px 12px;">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 10px 30px rgba(15,23,42,0.08);">
                  <!-- Header -->
                  <tr>
                    <td style="background-color:#070B1A;background:linear-gradient(135deg,#070B1A 0%,#172554 55%,#1e3a8a 100%);padding:32px 28px;text-align:center;">
                      <img src="https://www.finsocap.com/images/white_logo.png" alt="Finsocap" height="34" style="height:34px;width:auto;display:inline-block;margin-bottom:14px;" />
                      <div>
                        <span style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#064e3b;border:1px solid #10b981;color:#34d399;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">
                          Request Confirmed
                        </span>
                      </div>
                      <h1 style="margin:14px 0 6px;color:#ffffff !important;font-size:22px;font-weight:800;line-height:1.3;">
                        <font color="#ffffff">We&apos;ve Received Your Inquiry!</font>
                      </h1>
                      <p style="margin:0;color:#e2e8f0 !important;font-size:13px;line-height:1.5;">
                        <font color="#e2e8f0">India&apos;s B2B2C Financial, Tax &amp; Compliance Partner Network</font>
                      </p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding:28px;">
                      <p style="margin:0 0 14px;color:#0f172a;font-size:15px;line-height:1.6;">
                        Hi <strong>${safeName}</strong>,
                      </p>
                      <p style="margin:0 0 20px;color:#475569;font-size:14px;line-height:1.65;">
                        Thank you for connecting with <strong>Finsocap</strong>. Our support team has received your request and will call you on <strong>${safePhone}</strong> shortly.
                      </p>

                      <!-- Summary Box -->
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;margin-bottom:22px;">
                        <tr>
                          <td style="padding:16px 18px;">
                            <p style="margin:0 0 10px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#4f46e5;">
                              Inquiry Summary
                            </p>
                            <p style="margin:0 0 6px;font-size:13px;color:#334155;">
                              <strong>Service / Topic:</strong> ${safeService}
                            </p>
                            ${safeCompany ? `<p style="margin:0 0 6px;font-size:13px;color:#334155;"><strong>Company / Organisation:</strong> ${safeCompany}</p>` : ""}
                            <p style="margin:0;font-size:13px;color:#334155;">
                              <strong>Callback Number:</strong> ${safePhone}
                            </p>
                          </td>
                        </tr>
                      </table>

                      <!-- CTA -->
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
                        <tr>
                          <td align="center">
                            <a href="https://www.finsocap.com" style="display:inline-block;padding:13px 26px;border-radius:999px;background-color:#172554;background:linear-gradient(90deg,#172554,#0d9488);color:#ffffff !important;font-size:13px;font-weight:700;text-decoration:none;">
                              <font color="#ffffff">Explore Finsocap Partner Portal &rarr;</font>
                            </a>
                          </td>
                        </tr>
                      </table>

                      <!-- Signature -->
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e2e8f0;padding-top:18px;">
                        <tr>
                          <td>
                            <p style="margin:0 0 2px;font-size:14px;font-weight:800;color:#0f172a;">Team Finsocap</p>
                            <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#4f46e5;">Partner Support &amp; Onboarding Desk</p>
                            <p style="margin:0;font-size:12px;color:#64748b;line-height:1.6;">
                              <strong>Phone:</strong> +91 98732 07632 &nbsp;|&nbsp; <strong>Email:</strong> support@finsocap.com<br/>
                              <strong>Website:</strong> <a href="https://www.finsocap.com" style="color:#2563eb;text-decoration:none;">www.finsocap.com</a><br/>
                              <strong>Office:</strong> 717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP 201005
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color:#0f172a;padding:14px 20px;text-align:center;color:#94a3b8;font-size:11px;">
                      &copy; 2026 Finsocap Enterprise. All rights reserved.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `;
      await transporter
        .sendMail({
          from: `"Finsocap Support" <${smtpUser}>`,
          to: safeEmail,
          subject: "Thank you for contacting Finsocap — Request Received",
          html: userHtml,
        })
        .catch(() => console.warn("Lead received but customer confirmation failed"));
    }

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    attempts.delete(key);
    return res.status(500).json({
      ok: false,
      error: "Failed to send email. Please try again.",
    });
  }
}
