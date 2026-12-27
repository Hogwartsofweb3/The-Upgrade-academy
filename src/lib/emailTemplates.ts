import type { PlanId } from "@/data/plans";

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
  planId: PlanId;
  planName: string;
  amountNaira: number;
  transactionRef: string;
  accessToken: string;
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
    subject: `[Verified Enrollment] ${data.fullName} | ${data.planName} (${formattedAmount})`,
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
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Issued Vault Token</td>
              <td style="font-family:monospace;font-weight:700;color:#191919;">${escapeHtml(data.accessToken)}</td>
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

/**
 * Branded Email #1 — Monthly Plan Applicants (₦7,500 / month)
 * Sent from thevineglobal1@gmail.com
 */
export function buildMonthlyApplicantEmail(
  data: ApplicantDossier,
  whatsappCommunityUrl: string,
  portalUrl: string
): {
  subject: string;
  html: string;
} {
  const formattedAmount = `₦${data.amountNaira.toLocaleString("en-NG")}`;

  return {
    subject: `Welcome to The Ordered Life (Monthly Access): Your Private Login Token Inside`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      <tr>
        <td style="background:#191919;padding:32px;border-bottom:4px solid #F44336;">
          <p style="margin:0;color:#FFBE98;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
            The Upgrade Academy • Monthly Mentorship Pass
          </p>
          <h1 style="margin:10px 0 0;color:#F4F1E8;font-size:24px;font-weight:800;">
            Your Monthly Seat Is Confirmed
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#333;">
            Welcome to <strong>The Ordered Life</strong> with Dr. Joshua Agunbiade. Your <strong>Monthly Plan</strong> payment has been verified, securing your access to this month&apos;s Live Zoom Q&amp;A, Deep-Dive Podcast Session, and our Private Recorded Media Vault.
          </p>

          <!-- Private Media Vault Login Token Box -->
          <div style="background:#191919;color:#F4F1E8;border-radius:12px;padding:20px 22px;margin-bottom:22px;border-left:4px solid #F44336;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#FFBE98;">
              Your Exclusive Media Vault Login Token (Monthly)
            </p>
            <p style="margin:6px 0 12px;font-family:monospace;font-size:20px;font-weight:800;letter-spacing:2px;color:#FFFFFF;">
              ${escapeHtml(data.accessToken)}
            </p>
            <p style="margin:0 0 14px;font-size:12px;line-height:1.5;color:#D6D2C7;">
              Use your registered email (<strong>${escapeHtml(data.email)}</strong>) and this personal token to sign into the Private Media Vault 24–48 hours after each live session.
            </p>
            <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:13px;padding:11px 20px;border-radius:8px;">
              Open Private Media Vault →
            </a>
          </div>

          <!-- Strict Anti-Sharing Security Notice -->
          <div style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:10px;padding:14px 16px;margin-bottom:22px;font-size:12.5px;line-height:1.6;color:#191919;">
            <strong>Exclusivity &amp; Security Notice:</strong> Your token is tied exclusively to your account and active on one device at a time. Links cannot be shared, and our media vault uses hardware-level playback protection (blocking screen recording and screenshots). Sharing your token will trigger automatic revocation.
          </div>

          <!-- Payment Receipt -->
          <div style="background:#F4F1E8;border-radius:12px;padding:16px 20px;margin-bottom:22px;font-size:13.5px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Payment Receipt
            </p>
            <p style="margin:4px 0;"><strong>Plan:</strong> Monthly Plan (Special Cohort Rate)</p>
            <p style="margin:4px 0;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
            <p style="margin:4px 0;"><strong>Squad Reference:</strong> <span style="font-family:monospace;">${escapeHtml(data.transactionRef)}</span></p>
            <p style="margin:8px 0 0;font-size:12px;color:#555;"><em>Note: Access covers your paid month. You can renew 3 days before the next month unlocks or upgrade to the Annual Plan anytime.</em></p>
          </div>

          <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:14px;padding:13px 22px;border-radius:10px;">
            Join WhatsApp Cohort Onboarding →
          </a>

          <p style="margin:28px 0 0;padding-top:18px;border-top:1px solid #EFECE4;font-size:12px;line-height:1.6;color:#666;">
            <strong>Questions or Upgrades?</strong> Reply to <a href="mailto:thevineglobal1@gmail.com" style="color:#F44336;">thevineglobal1@gmail.com</a>.<br/>
            <strong>Refund Policy:</strong> Full refund within 7 days of payment if no live sessions or recordings have been accessed.<br/>
            <em>&ldquo;You will not remain where you started.&rdquo;</em> | The Upgrade Academy
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #2 — Annual / Full-Year Plan Applicants (₦90,000 / year)
 * Sent from thevineglobal1@gmail.com
 */
export function buildYearlyApplicantEmail(
  data: ApplicantDossier,
  whatsappCommunityUrl: string,
  portalUrl: string
): {
  subject: string;
  html: string;
} {
  const formattedAmount = `₦${data.amountNaira.toLocaleString("en-NG")}`;

  return {
    subject: `Welcome to The Ordered Life (Full-Year Access): Your 12-Month Vault Token Inside`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      <tr>
        <td style="background:#191919;padding:34px 32px;border-bottom:4px solid #F44336;">
          <p style="margin:0;color:#FFBE98;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
            The Upgrade Academy • Full 12-Month Cohort Pass
          </p>
          <h1 style="margin:10px 0 0;color:#F4F1E8;font-size:25px;font-weight:800;">
            Welcome to a Full Year of Structure
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#333;">
            Congratulations on committing to the complete 12-month journey of <strong>The Ordered Life</strong> led by Dr. Joshua Agunbiade. Your <strong>Annual Plan</strong> payment is verified, giving you uninterrupted access to all 12 Live Zoom Q&amp;As, all 12 Deep-Dive Podcasts, and the entire Private Recorded Library (including priority access to prior cohort recordings).
          </p>

          <!-- Full-Year Private Media Vault Token Box -->
          <div style="background:#191919;color:#F4F1E8;border-radius:12px;padding:22px;margin-bottom:22px;border-left:4px solid #F44336;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#FFBE98;">
              Your Exclusive 12-Month Media Vault Login Token
            </p>
            <p style="margin:6px 0 12px;font-family:monospace;font-size:20px;font-weight:800;letter-spacing:2px;color:#FFFFFF;">
              ${escapeHtml(data.accessToken)}
            </p>
            <p style="margin:0 0 14px;font-size:12px;line-height:1.5;color:#D6D2C7;">
              Sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and this personal token. Every new session unlocks automatically inside your private vault within 24–48 hours with no monthly renewals required.
            </p>
            <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:13px;padding:11px 20px;border-radius:8px;">
              Access Your 12-Month Media Vault →
            </a>
          </div>

          <!-- Strict Anti-Sharing Security Notice -->
          <div style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:10px;padding:14px 16px;margin-bottom:22px;font-size:12.5px;line-height:1.6;color:#191919;">
            <strong>Exclusivity &amp; Security Notice:</strong> Your Annual Vault Token is strictly personal and bound to one active playback session at a time. All video streams are protected against link sharing, screenshots, and screen recording. Unauthorized sharing will permanently suspend portal access.
          </div>

          <!-- Payment Receipt -->
          <div style="background:#F4F1E8;border-radius:12px;padding:16px 20px;margin-bottom:22px;font-size:13.5px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Annual Payment Receipt
            </p>
            <p style="margin:4px 0;"><strong>Plan:</strong> Annual Plan (Complete 12-Month Access)</p>
            <p style="margin:4px 0;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
            <p style="margin:4px 0;"><strong>Squad Reference:</strong> <span style="font-family:monospace;">${escapeHtml(data.transactionRef)}</span></p>
            <p style="margin:4px 0;"><strong>Vault Entitlement:</strong> Full 12-Month Archive + Priority Past Recordings</p>
          </div>

          <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:14px;padding:13px 22px;border-radius:10px;">
            Complete WhatsApp Community Onboarding →
          </a>

          <p style="margin:28px 0 0;padding-top:18px;border-top:1px solid #EFECE4;font-size:12px;line-height:1.6;color:#666;">
            <strong>Dedicated Support:</strong> Reply directly to <a href="mailto:thevineglobal1@gmail.com" style="color:#F44336;">thevineglobal1@gmail.com</a>.<br/>
            <strong>Refund Policy:</strong> Full refund within 7 days of payment if no live sessions or recordings have been accessed.<br/>
            <em>&ldquo;You will not remain where you started.&rdquo;</em> | The Upgrade Academy
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

export function buildApplicantWelcomeEmail(
  data: ApplicantDossier,
  whatsappCommunityUrl: string,
  portalUrl: string
): {
  subject: string;
  html: string;
} {
  return data.planId === "monthly"
    ? buildMonthlyApplicantEmail(data, whatsappCommunityUrl, portalUrl)
    : buildYearlyApplicantEmail(data, whatsappCommunityUrl, portalUrl);
}
