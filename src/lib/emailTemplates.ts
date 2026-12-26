export interface ApplicantDossier {
  fullName: string;
  email: string;
  whatsapp: string;
  ageRange: string;
  location: string;
  occupation: string;
  upgradeAreas: string;
  whyJoin: string;
  hearAbout: string;
  planName: string;
  amountNaira: number;
  transactionRef: string;
  specialNeeds: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toWaMeLink(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}`;
}

export function buildAdminDossierEmail(data: ApplicantDossier): {
  subject: string;
  html: string;
} {
  const waLink = toWaMeLink(data.whatsapp);
  const formattedAmount = `₦${data.amountNaira.toLocaleString("en-NG")}`;

  return {
    subject: `[New Verified Enrollment] ${data.fullName} — ${data.planName}`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      <tr>
        <td style="background:#191919;padding:28px 32px;border-bottom:4px solid #F44336;">
          <p style="margin:0;color:#FFBE98;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
            The Upgrade Academy • Verified Squad Enrollment
          </p>
          <h1 style="margin:8px 0 0;color:#F4F1E8;font-size:22px;font-weight:800;">
            New Applicant Dossier
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;width:38%;">Full Name</td>
              <td style="font-weight:700;color:#191919;">${escapeHtml(data.fullName)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">WhatsApp</td>
              <td><a href="${waLink}" style="color:#F44336;font-weight:700;text-decoration:none;">${escapeHtml(data.whatsapp)} (Chat on WhatsApp →)</a></td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Email</td>
              <td>${escapeHtml(data.email)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Age Range</td>
              <td>${escapeHtml(data.ageRange)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">City &amp; Country</td>
              <td>${escapeHtml(data.location)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Occupation</td>
              <td>${escapeHtml(data.occupation)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Areas to Upgrade</td>
              <td>${escapeHtml(data.upgradeAreas)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Referral Source</td>
              <td>${escapeHtml(data.hearAbout)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Plan &amp; Amount Paid</td>
              <td style="font-weight:800;color:#F44336;">${escapeHtml(data.planName)} (${formattedAmount})</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Squad Reference</td>
              <td style="font-family:monospace;">${escapeHtml(data.transactionRef)}</td>
            </tr>
          </table>

          ${
            data.whyJoin
              ? `<div style="margin-top:20px;padding:16px;background:#F4F1E8;border-radius:10px;">
                  <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#666;">Why They Joined</p>
                  <p style="margin:0;font-size:14px;line-height:1.6;">${escapeHtml(data.whyJoin)}</p>
                </div>`
              : ""
          }

          ${
            data.specialNeeds
              ? `<div style="margin-top:12px;padding:16px;background:#FFF4EC;border-radius:10px;">
                  <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#666;">Questions / Special Needs</p>
                  <p style="margin:0;font-size:14px;line-height:1.6;">${escapeHtml(data.specialNeeds)}</p>
                </div>`
              : ""
          }
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

export function buildApplicantWelcomeEmail(
  data: ApplicantDossier,
  whatsappCommunityUrl: string
): {
  subject: string;
  html: string;
} {
  const formattedAmount = `₦${data.amountNaira.toLocaleString("en-NG")}`;

  return {
    subject: `Welcome to The Ordered Life — Seat Confirmed (${data.transactionRef})`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      <tr>
        <td style="background:#191919;padding:32px;border-bottom:4px solid #F44336;">
          <p style="margin:0;color:#FFBE98;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
            The Upgrade Academy • Become More.
          </p>
          <h1 style="margin:10px 0 0;color:#F4F1E8;font-size:24px;font-weight:800;">
            Your Seat in The Ordered Life Is Confirmed
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:32px;">
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#333;">
            Welcome to <strong>The Ordered Life</strong> 12-month mentorship cohort led by Dr. Joshua Agunbiade. Your payment has been verified and your seat is officially reserved.
          </p>

          <div style="background:#F4F1E8;border-radius:12px;padding:18px 20px;margin-bottom:24px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Payment Receipt
            </p>
            <p style="margin:4px 0;font-size:14px;"><strong>Plan:</strong> ${escapeHtml(data.planName)}</p>
            <p style="margin:4px 0;font-size:14px;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
            <p style="margin:4px 0;font-size:14px;"><strong>Squad Reference:</strong> <span style="font-family:monospace;">${escapeHtml(data.transactionRef)}</span></p>
          </div>

          <p style="margin:0 0 14px;font-size:14px;font-weight:700;">Next Onboarding Step:</p>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#444;">
            Join the official WhatsApp onboarding line below so our team can add you to your cohort community and send your live Zoom schedule.
          </p>

          <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:14px;padding:14px 24px;border-radius:10px;">
            Complete WhatsApp Onboarding →
          </a>

          <p style="margin:28px 0 0;padding-top:18px;border-top:1px solid #EFECE4;font-size:12px;line-height:1.6;color:#666;">
            <strong>Refund Policy Summary:</strong> Full refund within 7 days of payment if and only if no sessions or recordings have been accessed.<br/>
            <em>&ldquo;You will not remain where you started.&rdquo;</em> — The Upgrade Academy
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
