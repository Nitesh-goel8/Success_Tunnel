import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const FROM_EMAIL = "Success Tunnel <noreply@successtunnel.com>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@successtunnel.com";

interface ContactEmailData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface ConsultationEmailData {
  name: string;
  phone: string;
  email: string;
  preferred_date: string;
  preferred_time: string;
  service: string;
  message?: string;
}

function baseTemplate(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#F8FAFC;font-family:'Inter',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px rgba(0,0,0,0.05);">
        <tr><td style="background:linear-gradient(135deg,#0F172A,#2563EB);padding:32px 40px;">
          <h1 style="margin:0;color:#FFFFFF;font-size:24px;font-weight:600;">Success Tunnel</h1>
          <p style="margin:8px 0 0;color:#94A3B8;font-size:14px;">Your Trusted Partner for Growth</p>
        </td></tr>
        <tr><td style="padding:40px;">${content}</td></tr>
        <tr><td style="background:#F8FAFC;padding:24px 40px;border-top:1px solid #E2E8F0;">
          <p style="margin:0;color:#64748B;font-size:12px;text-align:center;">
            © ${new Date().getFullYear()} Success Tunnel. All rights reserved.<br>
            Tower A, Level 12, Cyber Hub, Gurugram, Haryana 122002
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendContactNotification(data: ContactEmailData) {
  if (!resend) {
    console.log("[Email] Resend not configured. Contact notification:", data);
    return { success: true, mock: true };
  }

  const adminHtml = baseTemplate(`
    <h2 style="color:#0F172A;margin:0 0 24px;">New Contact Enquiry</h2>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:8px 0;color:#64748B;width:120px;">Name</td><td style="padding:8px 0;color:#111827;font-weight:500;">${data.name}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Phone</td><td style="padding:8px 0;color:#111827;">${data.phone}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Email</td><td style="padding:8px 0;color:#111827;">${data.email}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Service</td><td style="padding:8px 0;color:#111827;">${data.service}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;vertical-align:top;">Message</td><td style="padding:8px 0;color:#111827;">${data.message}</td></tr>
    </table>
  `);

  const userHtml = baseTemplate(`
    <h2 style="color:#0F172A;margin:0 0 16px;">Thank You, ${data.name}!</h2>
    <p style="color:#475569;line-height:1.6;margin:0 0 24px;">
      We've received your enquiry regarding <strong>${data.service}</strong>. 
      Our team will get back to you within 2 business hours.
    </p>
    <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;padding:16px;margin:0 0 24px;">
      <p style="margin:0;color:#166534;font-size:14px;">✓ Your enquiry has been successfully submitted</p>
    </div>
    <p style="color:#475569;line-height:1.6;margin:0;">
      Need immediate assistance? Call us at <strong>+91 98765 43210</strong> or 
      <a href="https://wa.me/919876543210" style="color:#2563EB;">chat on WhatsApp</a>.
    </p>
  `);

  await Promise.all([
    resend.emails.send({ from: FROM_EMAIL, to: ADMIN_EMAIL, subject: `New Contact: ${data.name} - ${data.service}`, html: adminHtml }),
    resend.emails.send({ from: FROM_EMAIL, to: data.email, subject: "We've Received Your Enquiry - Success Tunnel", html: userHtml }),
  ]);

  return { success: true };
}

export async function sendConsultationNotification(data: ConsultationEmailData) {
  if (!resend) {
    console.log("[Email] Resend not configured. Consultation notification:", data);
    return { success: true, mock: true };
  }

  const adminHtml = baseTemplate(`
    <h2 style="color:#0F172A;margin:0 0 24px;">New Consultation Booking</h2>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:8px 0;color:#64748B;width:140px;">Name</td><td style="padding:8px 0;color:#111827;font-weight:500;">${data.name}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Phone</td><td style="padding:8px 0;color:#111827;">${data.phone}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Email</td><td style="padding:8px 0;color:#111827;">${data.email}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Date</td><td style="padding:8px 0;color:#111827;">${data.preferred_date}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Time</td><td style="padding:8px 0;color:#111827;">${data.preferred_time}</td></tr>
      <tr><td style="padding:8px 0;color:#64748B;">Service</td><td style="padding:8px 0;color:#111827;">${data.service}</td></tr>
      ${data.message ? `<tr><td style="padding:8px 0;color:#64748B;vertical-align:top;">Message</td><td style="padding:8px 0;color:#111827;">${data.message}</td></tr>` : ""}
    </table>
  `);

  const userHtml = baseTemplate(`
    <h2 style="color:#0F172A;margin:0 0 16px;">Consultation Confirmed!</h2>
    <p style="color:#475569;line-height:1.6;margin:0 0 24px;">
      Hi ${data.name}, your consultation for <strong>${data.service}</strong> has been scheduled.
    </p>
    <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:20px;margin:0 0 24px;">
      <p style="margin:0 0 8px;color:#1E40AF;font-weight:600;">📅 ${data.preferred_date}</p>
      <p style="margin:0;color:#1E40AF;">🕐 ${data.preferred_time}</p>
    </div>
    <p style="color:#475569;line-height:1.6;margin:0;">
      Our consultant will call you at the scheduled time. For changes, reply to this email or call +91 98765 43210.
    </p>
  `);

  await Promise.all([
    resend.emails.send({ from: FROM_EMAIL, to: ADMIN_EMAIL, subject: `New Booking: ${data.name} - ${data.service}`, html: adminHtml }),
    resend.emails.send({ from: FROM_EMAIL, to: data.email, subject: "Consultation Confirmed - Success Tunnel", html: userHtml }),
  ]);

  return { success: true };
}
