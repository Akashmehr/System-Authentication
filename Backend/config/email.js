const nodemailer = require('nodemailer');

// ── Transporter ────────────────────────────────────────────────
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',                 // Gmail SMTP
    auth: {
      user: process.env.EMAIL_USER,  // your Gmail address
      pass: process.env.EMAIL_PASS,  // 16-char App Password from Google
    },
  });

// ── Send Email ─────────────────────────────────────────────────
const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"MERN Auth" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    html,
  });
  console.log('✅ Email sent to:', to, '| ID:', info.messageId);
};

// ── Welcome Email Template ─────────────────────────────────────
const welcomeEmailTemplate = (name) => `
<!DOCTYPE html>
<html>
<body style="font-family:Arial,sans-serif;background:#f4f4f4;padding:20px;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:40px;text-align:center;">
      <h1 style="color:#fff;margin:0;">Welcome to MERN Auth! 🎉</h1>
    </div>
    <div style="padding:40px;">
      <h2 style="color:#1f2937;">Hi ${name}!</h2>
      <p style="color:#6b7280;font-size:16px;line-height:1.6;">
        Your account has been successfully created. We're excited to have you!
      </p>
      <div style="text-align:center;margin:32px 0;">
        <a href="${process.env.CLIENT_URL}/login"
           style="background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;
                  padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;">
          Go to Login →
        </a>
      </div>
      <p style="color:#9ca3af;font-size:13px;text-align:center;">
        Didn't create this account? You can safely ignore this email.
      </p>
    </div>
  </div>
</body>
</html>`;

// ── Reset Password Email Template ──────────────────────────────
const resetPasswordEmailTemplate = (name, resetUrl) => `
<!DOCTYPE html>
<html>
<body style="font-family:Arial,sans-serif;background:#f4f4f4;padding:20px;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#f59e0b,#ef4444);padding:40px;text-align:center;">
      <h1 style="color:#fff;margin:0;">Password Reset Request 🔐</h1>
    </div>
    <div style="padding:40px;">
      <h2 style="color:#1f2937;">Hi ${name}!</h2>
      <p style="color:#6b7280;font-size:16px;line-height:1.6;">
        We received a request to reset your password. Click the button below.
      </p>
      <div style="text-align:center;margin:32px 0;">
        <a href="${resetUrl}"
           style="background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;
                  padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;">
          Reset My Password →
        </a>
      </div>
      <p style="color:#ef4444;font-size:14px;text-align:center;">
        ⚠️ This link expires in <strong>10 minutes</strong>.
      </p>
      <p style="color:#9ca3af;font-size:13px;text-align:center;">
        Didn't request this? You can safely ignore this email.
      </p>
    </div>
  </div>
</body>
</html>`;

module.exports = { sendEmail, welcomeEmailTemplate, resetPasswordEmailTemplate };