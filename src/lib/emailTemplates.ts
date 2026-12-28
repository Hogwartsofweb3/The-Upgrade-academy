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

const EMAIL_LOGO_SVG = `<svg width="34" height="34" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
  <path d="M8 10 H58 L43 27 H26 V45 H8 Z" fill="#F4F1E8" />
  <path d="M8 52 H26 V57 C26 70.25 36.75 81 50 81 C63.25 81 74 70.25 74 57 V34 L55 53 H35 L77 10 H92 V57 C92 80.2 73.2 99 50 99 C26.8 99 8 80.2 8 57 Z" fill="#F44336" />
</svg>`;

function buildBrandedHeader(passLabel: string, headline: string): string {
  return `
      <tr>
        <td style="background:#191919;padding:24px 28px;border-bottom:4px solid #F44336;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td valign="middle">
                <table cellpadding="0" cellspacing="0">
                  <tr>
                    <td valign="middle" style="padding-right:10px;">
                      ${EMAIL_LOGO_SVG}
                    </td>
                    <td valign="middle" style="line-height:1.05;letter-spacing:-0.02em;color:#F4F1E8;">
                      <div style="font-size:10px;font-weight:700;text-transform:uppercase;">THE</div>
                      <div style="font-size:12px;font-weight:800;text-transform:uppercase;">UPGRADE</div>
                      <div style="font-size:10px;font-weight:700;text-transform:uppercase;">ACADEMY</div>
                    </td>
                  </tr>
                </table>
              </td>
              <td align="right" valign="middle">
                <span style="display:inline-block;background:rgba(255,190,152,0.14);border:1px solid #FFBE98;color:#FFBE98;font-size:10px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;padding:6px 11px;border-radius:999px;white-space:nowrap;">
                  ${escapeHtml(passLabel)}
                </span>
              </td>
            </tr>
          </table>
          <h1 style="margin:20px 0 0;color:#F4F1E8;font-size:22px;font-weight:800;letter-spacing:-0.02em;">
            ${escapeHtml(headline)}
          </h1>
        </td>
      </tr>`;
}

function buildBrandedFooter(): string {
  return `
      <tr>
        <td style="background:#191919;padding:22px 28px;border-top:3px solid #FFBE98;color:#D6D2C7;font-size:12px;line-height:1.6;">
          <p style="margin:0 0 8px;color:#FFBE98;font-style:italic;font-size:13px;">
            &ldquo;You will not remain where you started.&rdquo;
          </p>
          <p style="margin:0 0 8px;color:#D6D2C7;">
            <strong style="color:#F4F1E8;">Refund Policy:</strong> Monthly members unable to access sessions receive a full refund. Annual members who choose not to continue receive a pro-rata balance refund (minus accessed months at ₦7,500/mo) within 5–7 business days.
          </p>
          <p style="margin:0;color:#A5A095;font-size:11px;">
            The Upgrade Academy &bull; <a href="https://theupgradeacademy.com" style="color:#FFBE98;text-decoration:none;">theupgradeacademy.com</a>
          </p>
        </td>
      </tr>`;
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
      ${buildBrandedHeader("Verified Squad Enrollment", "New Applicant Dossier")}
      <tr>
        <td style="padding:26px 28px;">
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
      ${buildBrandedFooter()}
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #1: Monthly Plan Applicants (₦7,500 / month)
 * Monthly members receive live Zoom, podcast, and Private Media Vault access (NO WhatsApp group).
 */
export function buildMonthlyApplicantEmail(
  data: ApplicantDossier,
  portalUrl: string
): {
  subject: string;
  html: string;
} {
  const formattedAmount = `₦${data.amountNaira.toLocaleString("en-NG")}`;

  return {
    subject: `Welcome to The Ordered Life (Monthly Pass): Your Private Vault Token Inside`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Monthly Mentorship Pass", "Your Monthly Seat Is Confirmed")}
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#333;">
            Welcome to <strong>The Ordered Life</strong> with Dr. Joshua Agunbiade. Your <strong>Monthly Plan</strong> payment has been verified, securing your access to this month&apos;s Live Zoom Q&amp;A, Deep-Dive Podcast Session, and our Private Recorded Media Vault.
          </p>

          <!-- Compact Personal Login Token Strip -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-left:4px solid #F44336;border-radius:12px;margin-bottom:18px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
                  Private Media Vault Token (Monthly)
                </p>
                <p style="margin:4px 0 0;font-family:monospace;font-size:17px;font-weight:800;letter-spacing:1.5px;color:#191919;">
                  ${escapeHtml(data.accessToken)}
                </p>
              </td>
              <td align="right" valign="middle" style="padding:14px 16px;">
                <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12px;padding:10px 16px;border-radius:8px;white-space:nowrap;">
                  Open Vault →
                </a>
              </td>
            </tr>
          </table>

          <p style="margin:0 0 18px;font-size:12.5px;line-height:1.6;color:#555;">
            Sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and token above. Your token is strictly personal, limited to one active device at a time, and protected against link sharing and screen recording.
          </p>

          <!-- Payment Receipt -->
          <div style="background:#F4F1E8;border-radius:12px;padding:15px 18px;font-size:13px;">
            <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Payment Receipt
            </p>
            <p style="margin:3px 0;"><strong>Plan:</strong> Monthly Plan</p>
            <p style="margin:3px 0;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
            <p style="margin:3px 0;"><strong>Squad Reference:</strong> <span style="font-family:monospace;">${escapeHtml(data.transactionRef)}</span></p>
          </div>
        </td>
      </tr>
      ${buildBrandedFooter()}
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #2: Annual Plan Applicants (₦80,000 / year)
 * Annual members receive full 12-month archive + Exclusive WhatsApp Community access.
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
    subject: `Welcome to The Ordered Life (Annual Pass): Your 12-Month Vault Token Inside`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Annual Cohort Pass", "Welcome to a Full Year of Structure")}
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#333;">
            Congratulations on committing to the complete 12-month journey of <strong>The Ordered Life</strong> led by Dr. Joshua Agunbiade. Your <strong>Annual Plan</strong> payment is verified, granting you uninterrupted access to all 12 Live Zoom Q&amp;As, all 12 Deep-Dive Podcasts, the complete Private Recorded Library, and our exclusive Annual Members WhatsApp Community.
          </p>

          <!-- Compact Personal Login Token Strip -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-left:4px solid #F44336;border-radius:12px;margin-bottom:18px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
                  12-Month Media Vault Token (Annual)
                </p>
                <p style="margin:4px 0 0;font-family:monospace;font-size:17px;font-weight:800;letter-spacing:1.5px;color:#191919;">
                  ${escapeHtml(data.accessToken)}
                </p>
              </td>
              <td align="right" valign="middle" style="padding:14px 16px;">
                <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12px;padding:10px 16px;border-radius:8px;white-space:nowrap;">
                  Open Vault →
                </a>
              </td>
            </tr>
          </table>

          <p style="margin:0 0 18px;font-size:12.5px;line-height:1.6;color:#555;">
            Sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and token above. Your token is strictly personal, bound to one active playback device at a time, and protected against link sharing and screen recording.
          </p>

          <!-- Exclusive Annual WhatsApp Community Box -->
          <div style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:12px;padding:16px 18px;margin-bottom:18px;">
            <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#191919;">
              Exclusive Annual Member Benefit
            </p>
            <p style="margin:0 0 12px;font-size:13px;line-height:1.55;color:#333;">
              As an Annual Plan member, you have direct access to The Upgrade Academy WhatsApp Accountability Community.
            </p>
            <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12.5px;padding:10px 18px;border-radius:8px;">
              Join Annual WhatsApp Community →
            </a>
          </div>

          <!-- Payment Receipt -->
          <div style="background:#F4F1E8;border-radius:12px;padding:15px 18px;font-size:13px;">
            <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Annual Payment Receipt
            </p>
            <p style="margin:3px 0;"><strong>Plan:</strong> Annual Plan (Complete 12-Month Access)</p>
            <p style="margin:3px 0;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
            <p style="margin:3px 0;"><strong>Squad Reference:</strong> <span style="font-family:monospace;">${escapeHtml(data.transactionRef)}</span></p>
            <p style="margin:3px 0;"><strong>Vault Entitlement:</strong> Full 12-Month Archive + Priority Past Recordings</p>
          </div>
        </td>
      </tr>
      ${buildBrandedFooter()}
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
    ? buildMonthlyApplicantEmail(data, portalUrl)
    : buildYearlyApplicantEmail(data, whatsappCommunityUrl, portalUrl);
}

export interface ScholarshipAwardData {
  fullName: string;
  email: string;
  tier: PlanId;
  accessToken: string;
}

/**
 * Branded Email #3: Scholarship Award Notification
 * Informs awarded students of their scholarship, personal access token, and exact next steps.
 */
export function buildScholarshipAwardEmail(
  data: ScholarshipAwardData,
  portalUrl: string,
  whatsappCommunityUrl?: string
): {
  subject: string;
  html: string;
} {
  const isAnnual = data.tier === "full-year";
  const tierLabel = isAnnual
    ? "Annual Mentorship Scholarship (12 Months)"
    : "Monthly Mentorship Scholarship";

  return {
    subject: `Congratulations! You Have Been Awarded a Scholarship to The Ordered Life`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Scholarship Award Pass", "Congratulations, You Have Been Awarded a Scholarship")}
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#333;">
            We are delighted to inform you that Dr. Joshua Agunbiade and The Upgrade Academy Admissions Team have awarded you a <strong>${escapeHtml(tierLabel)}</strong> for <strong>The Ordered Life</strong>. You have full member access to the live Zoom teachings, podcast sessions, and our Private Recorded Media Vault.
          </p>

          <!-- Compact Scholarship Token Strip -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-left:4px solid #F44336;border-radius:12px;margin-bottom:18px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
                  Your Personal Scholarship Vault Token
                </p>
                <p style="margin:4px 0 0;font-family:monospace;font-size:17px;font-weight:800;letter-spacing:1.5px;color:#191919;">
                  ${escapeHtml(data.accessToken)}
                </p>
              </td>
              <td align="right" valign="middle" style="padding:14px 16px;">
                <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12px;padding:10px 16px;border-radius:8px;white-space:nowrap;">
                  Open Vault →
                </a>
              </td>
            </tr>
          </table>

          <!-- Next Steps to Follow -->
          <div style="background:#F4F1E8;border-radius:12px;padding:16px 18px;margin-bottom:18px;font-size:13.5px;line-height:1.65;">
            <p style="margin:0 0 8px;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#F44336;">
              Your Next Steps
            </p>
            <p style="margin:0 0 6px;"><strong>1. Activate Your Media Vault:</strong> Visit <a href="${escapeHtml(portalUrl)}" style="color:#F44336;font-weight:700;">${escapeHtml(portalUrl)}</a> and sign in using your registered email (<strong>${escapeHtml(data.email)}</strong>) and the personal token above.</p>
            <p style="margin:0 0 6px;"><strong>2. Attend Live Sessions:</strong> Watch your inbox for your monthly Zoom link and schedule reminders ahead of each teaching.</p>
            <p style="margin:0;"><strong>3. Honor the Exclusivity Standard:</strong> Your token is permanently bound to your email and one active device. Sharing your token or attempting to record/redistribute sessions will automatically revoke your scholarship.</p>
          </div>

          ${
            isAnnual && whatsappCommunityUrl
              ? `<div style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:12px;padding:16px 18px;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#191919;">Annual Scholar Benefit</p>
                  <p style="margin:0 0 12px;font-size:13px;color:#333;">Join the exclusive Annual Members WhatsApp Accountability Community below:</p>
                  <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12.5px;padding:10px 18px;border-radius:8px;">
                    Join Annual WhatsApp Community →
                  </a>
                </div>`
              : ""
          }
        </td>
      </tr>
      ${buildBrandedFooter()}
    </table>
  </body>
</html>`,
  };
}
