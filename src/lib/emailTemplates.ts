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

export interface ScholarshipAwardData {
  fullName: string;
  email: string;
  tier: PlanId;
  /** Number of months awarded for Monthly Scholarships (1, 2, 3, 6, etc.). Defaults to 1 for monthly, 12 for full-year. */
  monthsAwarded?: number;
  /** Optional human-readable period label, e.g. "January 2027" or "January – March 2027". */
  awardPeriod?: string;
  accessToken: string;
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

const SITE_BASE_URL = "https://theupgradeacademy.com";
const LOGO_PNG_URL = `${SITE_BASE_URL}/images/tua-logo-email.png`;

/**
 * Email-safe HTML geometric brand pattern strip (renders even if images are blocked in Gmail/Outlook)
 */
const BRAND_PATTERN_BAR = `
      <tr>
        <td style="padding:0;line-height:0;font-size:0;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="22%" height="6" style="background:#F44336;font-size:0;line-height:0;">&nbsp;</td>
              <td width="16%" height="6" style="background:#FFBE98;font-size:0;line-height:0;">&nbsp;</td>
              <td width="14%" height="6" style="background:#191919;font-size:0;line-height:0;">&nbsp;</td>
              <td width="18%" height="6" style="background:#F44336;font-size:0;line-height:0;">&nbsp;</td>
              <td width="12%" height="6" style="background:#F4F1E8;font-size:0;line-height:0;">&nbsp;</td>
              <td width="18%" height="6" style="background:#FFBE98;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
          </table>
        </td>
      </tr>`;

function buildBrandedHeader(passLabel: string, headline: string, subEyebrow?: string): string {
  return `
      <tr>
        <td style="background:#191919;padding:28px 32px 26px;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td valign="middle">
                <table cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td valign="middle" style="padding-right:12px;">
                      <img src="${LOGO_PNG_URL}" width="38" height="38" alt="The Upgrade Academy" style="display:block;border:0;outline:none;text-decoration:none;" />
                    </td>
                    <td valign="middle" style="font-family:Arial,Helvetica,sans-serif;line-height:1.05;letter-spacing:0.04em;color:#F4F1E8;">
                      <div style="font-size:10px;font-weight:700;text-transform:uppercase;">THE</div>
                      <div style="font-size:13px;font-weight:800;text-transform:uppercase;">UPGRADE</div>
                      <div style="font-size:10px;font-weight:700;text-transform:uppercase;">ACADEMY</div>
                    </td>
                  </tr>
                </table>
              </td>
              <td align="right" valign="middle">
                <span style="display:inline-block;background:rgba(255,190,152,0.12);border:1px solid #FFBE98;color:#FFBE98;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:800;letter-spacing:1.3px;text-transform:uppercase;padding:6px 12px;border-radius:999px;white-space:nowrap;">
                  ${escapeHtml(passLabel)}
                </span>
              </td>
            </tr>
          </table>
          ${
            subEyebrow
              ? `<p style="margin:22px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#FFBE98;">${escapeHtml(subEyebrow)}</p>`
              : `<div style="height:18px;font-size:0;line-height:0;">&nbsp;</div>`
          }
          <h1 style="margin:0;color:#F4F1E8;font-family:Georgia,'Times New Roman',serif;font-size:25px;font-weight:700;line-height:1.25;letter-spacing:-0.01em;">
            ${escapeHtml(headline)}
          </h1>
        </td>
      </tr>
      ${BRAND_PATTERN_BAR}`;
}

function buildCredentialPass(
  label: string,
  token: string,
  portalUrl: string
): string {
  return `
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #DDD6C7;border-radius:14px;overflow:hidden;margin:22px 0;">
            <tr>
              <td style="padding:16px 20px;border-bottom:1px dashed #D8D0C0;">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#F44336;">
                  ${escapeHtml(label)}
                </p>
                <p style="margin:6px 0 0;font-family:'Courier New',Courier,monospace;font-size:19px;font-weight:800;letter-spacing:2px;color:#191919;">
                  ${escapeHtml(token)}
                </p>
              </td>
              <td align="right" valign="middle" style="padding:16px 20px;border-bottom:1px dashed #D8D0C0;">
                <a href="${escapeHtml(portalUrl)}" style="display:inline-block;background:#F44336;color:#F4F1E8;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-weight:700;font-size:12px;padding:11px 18px;border-radius:9px;white-space:nowrap;">
                  Open Vault &rarr;
                </a>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:10px 20px;background:#F4F1E8;font-family:Arial,Helvetica,sans-serif;font-size:11.5px;color:#555555;">
                Strictly personal credential &bull; Single active device &bull; Hardware DRM protected
              </td>
            </tr>
          </table>`;
}

function buildSignOff(): string {
  return `
          <div style="margin-top:26px;padding-top:18px;border-top:1px solid #EFECE4;">
            <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:14px;color:#555555;">
              With expectation for your growth,
            </p>
            <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:800;color:#191919;">
              Dr. Joshua Agunbiade
            </p>
            <p style="margin:2px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#666666;">
              Founder &amp; Lead Coach, The Upgrade Academy
            </p>
          </div>`;
}

function buildBrandedFooter(includeRefund = true): string {
  return `
      ${BRAND_PATTERN_BAR}
      <tr>
        <td style="background:#191919;padding:24px 32px;color:#D6D2C7;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.65;">
          <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:15px;color:#FFBE98;">
            &ldquo;You will not remain where you started.&rdquo;
          </p>
          ${
            includeRefund
              ? `<p style="margin:0 0 12px;font-size:11.5px;color:#C8C3B8;">
                  <strong style="color:#F4F1E8;">Refund Policy:</strong> Tuition payments are non-refundable once access is granted. Refunds apply only if you are unable to access paid classes, live Q&amp;As, or recorded materials due to a verified issue on our end (processed within 5–7 business days).
                </p>`
              : ""
          }
          <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.6px;">
            <a href="https://www.youtube.com/channel/UCqV0Z_Ru9WdWXmU9v29hV6A" style="color:#FFBE98;text-decoration:none;">YouTube</a>
            &nbsp;&bull;&nbsp;
            <a href="https://www.instagram.com/_theupgradeacademy?jplx=Zjd0YmduaGlocDNz" style="color:#FFBE98;text-decoration:none;">Instagram</a>
            &nbsp;&bull;&nbsp;
            <a href="https://www.tiktok.com/@_theupgradeacademy" style="color:#FFBE98;text-decoration:none;">TikTok</a>
            &nbsp;&bull;&nbsp;
            <a href="https://theupgradeacademy.com" style="color:#F4F1E8;text-decoration:none;">theupgradeacademy.com</a>
          </p>
          <p style="margin:0;font-size:11px;color:#8E897E;">
            The Upgrade Academy &bull; Jos &amp; Abuja, Nigeria &bull; Global Online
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
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Verified Squad Enrollment", "New Applicant Dossier", "Admissions Operations")}
      <tr>
        <td style="padding:28px 32px;">
          <table width="100%" cellpadding="9" cellspacing="0" border="0" style="border-collapse:collapse;font-size:13.5px;">
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;width:38%;">Full Name</td>
              <td align="right" style="font-weight:800;color:#191919;">${escapeHtml(data.fullName)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">WhatsApp</td>
              <td align="right"><a href="${waLink}" style="color:#F44336;font-weight:700;text-decoration:none;">${escapeHtml(data.whatsapp)} (Chat &rarr;)</a></td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Email</td>
              <td align="right">${escapeHtml(data.email)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Age Range</td>
              <td align="right">${escapeHtml(data.ageRange)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">City &amp; Country</td>
              <td align="right">${escapeHtml(data.location)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Occupation</td>
              <td align="right">${escapeHtml(data.occupation)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Areas to Upgrade</td>
              <td align="right">${escapeHtml(data.upgradeAreas)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Referral Source</td>
              <td align="right">${escapeHtml(data.hearAbout)}</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Plan &amp; Amount Paid</td>
              <td align="right" style="font-weight:800;color:#F44336;">${escapeHtml(data.planName)} (${formattedAmount})</td>
            </tr>
            <tr style="border-bottom:1px solid #EFECE4;">
              <td style="font-weight:700;color:#666;">Squad Reference</td>
              <td align="right" style="font-family:'Courier New',Courier,monospace;">${escapeHtml(data.transactionRef)}</td>
            </tr>
            <tr>
              <td style="font-weight:700;color:#666;">Issued Vault Token</td>
              <td align="right" style="font-family:'Courier New',Courier,monospace;font-weight:800;color:#191919;">${escapeHtml(data.accessToken)}</td>
            </tr>
          </table>

          ${
            data.whyJoin
              ? `<div style="margin-top:20px;padding:16px;background:#F4F1E8;border-radius:10px;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:1.2px;color:#666;">Why They Joined</p>
                  <p style="margin:0;font-size:13.5px;line-height:1.6;">${escapeHtml(data.whyJoin)}</p>
                </div>`
              : ""
          }

          ${
            data.specialNeeds
              ? `<div style="margin-top:12px;padding:16px;background:#FFF4EC;border-radius:10px;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:1.2px;color:#666;">Questions / Special Needs</p>
                  <p style="margin:0;font-size:13.5px;line-height:1.6;">${escapeHtml(data.specialNeeds)}</p>
                </div>`
              : ""
          }
        </td>
      </tr>
      ${buildBrandedFooter(false)}
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #1: Monthly Plan Applicants (₦7,500 / month)
 * Executive welcome letter (NO WhatsApp group access).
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
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Monthly Mentorship Pass", "Your Monthly Seat Is Confirmed", "The Ordered Life • Enrollment Receipt")}
      <tr>
        <td style="padding:30px 32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 6px;font-size:14.5px;line-height:1.7;color:#333333;">
            Welcome to <strong>The Ordered Life</strong>. Your <strong>Monthly Plan</strong> payment has been verified, securing your access to this month&apos;s Live Zoom Q&amp;A, Deep-Dive Podcast Session, and our Private Recorded Media Vault.
          </p>

          ${buildCredentialPass("Personal Media Vault Credential (Monthly)", data.accessToken, portalUrl)}

          <p style="margin:0 0 22px;font-size:12.5px;line-height:1.65;color:#555555;">
            Sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and the credential above. Sharing your token or attempting to capture sessions will automatically revoke portal access.
          </p>

          <!-- 2-Column Architectural Receipt Ledger -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-radius:12px;overflow:hidden;">
            <tr>
              <td colspan="2" style="padding:12px 18px;background:#F4F1E8;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                Payment Ledger
              </td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Enrollment Plan</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;font-weight:700;color:#191919;">Monthly Plan</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Amount Paid</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:14px;font-weight:800;color:#F44336;">${formattedAmount}</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;font-size:13px;color:#666666;">Squad Reference</td>
              <td align="right" style="padding:10px 18px;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:700;color:#191919;">${escapeHtml(data.transactionRef)}</td>
            </tr>
          </table>

          ${buildSignOff()}
        </td>
      </tr>
      ${buildBrandedFooter(true)}
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #2: Annual Plan Applicants (₦80,000 / year)
 * Executive welcome letter WITH Exclusive Annual WhatsApp Community access.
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
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Annual Cohort Pass", "Welcome to a Full Year of Structure", "The Ordered Life • 12-Month Membership")}
      <tr>
        <td style="padding:30px 32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 6px;font-size:14.5px;line-height:1.7;color:#333333;">
            Congratulations on committing to the complete 12-month journey of <strong>The Ordered Life</strong>. Your <strong>Annual Plan</strong> payment is verified, granting you uninterrupted access to all 12 Live Zoom Q&amp;As, all 12 Deep-Dive Podcasts, the complete Private Recorded Library, and our exclusive Annual Members WhatsApp Community.
          </p>

          ${buildCredentialPass("12-Month Media Vault Credential (Annual)", data.accessToken, portalUrl)}

          <!-- Exclusive Annual WhatsApp Community Card -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:12px;margin-bottom:22px;">
            <tr>
              <td style="padding:18px 20px;">
                <p style="margin:0 0 5px;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#191919;">
                  Exclusive Annual Member Benefit
                </p>
                <p style="margin:0 0 14px;font-size:13px;line-height:1.6;color:#333333;">
                  As an Annual Plan member, you have direct access to The Upgrade Academy WhatsApp Accountability Community.
                </p>
                <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12.5px;padding:11px 18px;border-radius:9px;">
                  Join Annual WhatsApp Community &rarr;
                </a>
              </td>
            </tr>
          </table>

          <!-- 2-Column Architectural Receipt Ledger -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-radius:12px;overflow:hidden;">
            <tr>
              <td colspan="2" style="padding:12px 18px;background:#F4F1E8;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                Annual Payment Ledger
              </td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Enrollment Plan</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;font-weight:700;color:#191919;">Annual Plan (12 Months)</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Amount Paid</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:14px;font-weight:800;color:#F44336;">${formattedAmount}</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Squad Reference</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:700;color:#191919;">${escapeHtml(data.transactionRef)}</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;font-size:13px;color:#666666;">Vault Entitlement</td>
              <td align="right" style="padding:10px 18px;font-size:12.5px;font-weight:700;color:#191919;">Full 12-Month Archive + Certificate</td>
            </tr>
          </table>

          ${buildSignOff()}
        </td>
      </tr>
      ${buildBrandedFooter(true)}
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

/**
 * Branded Email #3A: Monthly Scholarship Award Notification (Supports 1 Month or Multi-Month Awards)
 */
export function buildMonthlyScholarshipAwardEmail(
  data: ScholarshipAwardData,
  portalUrl: string
): {
  subject: string;
  html: string;
} {
  const months = Math.max(1, Math.min(11, Math.round(data.monthsAwarded ?? 1)));
  const isSingleMonth = months === 1;
  const durationLabel = isSingleMonth ? "1-Month" : `${months}-Month`;
  const durationWords = isSingleMonth
    ? "1 full month"
    : `${months} consecutive months`;
  const periodText =
    data.awardPeriod?.trim() ||
    (isSingleMonth ? "Your Upcoming Cohort Month" : `${months} Consecutive Cohort Months`);

  const attendanceClause = isSingleMonth
    ? "Your <strong>1-Month Scholarship</strong> is conditional and strictly tied to active participation. If you fail to attend the live session for your awarded month without prior permission, your scholarship <strong>expires automatically</strong>."
    : `Your <strong>${durationLabel} Scholarship</strong> is conditional and strictly tied to active participation. Failing to consistently attend the live monthly sessions during your ${months}-month award without prior permission will result in the <strong>immediate revocation of your remaining scholarship months and Media Vault access</strong>.`;

  return {
    subject: `Congratulations! You Have Been Awarded a ${durationLabel} Scholarship to The Ordered Life`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader(
        `${durationLabel} Scholarship Pass`,
        `Congratulations, You Have Been Awarded a ${durationLabel} Scholarship`,
        "The Upgrade Academy Scholarship Fund"
      )}
      <tr>
        <td style="padding:30px 32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 6px;font-size:14.5px;line-height:1.7;color:#333333;">
            We are delighted to inform you that Dr. Joshua Agunbiade and The Upgrade Academy Admissions Team have awarded you a <strong>${durationLabel} Mentorship Scholarship</strong> covering <strong>${durationWords}</strong> of <strong>The Ordered Life</strong>. You have full member access to the live Zoom Q&amp;A ${isSingleMonth ? "session" : "sessions"}, deep-dive ${isSingleMonth ? "podcast" : "podcasts"}, and our Private Recorded Media Vault for your awarded period.
          </p>

          ${buildCredentialPass(`Personal ${durationLabel} Scholarship Credential`, data.accessToken, portalUrl)}

          <!-- Award Summary Ledger -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-radius:12px;overflow:hidden;margin-bottom:18px;">
            <tr>
              <td colspan="2" style="padding:12px 18px;background:#F4F1E8;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                Scholarship Award Summary
              </td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Award Duration</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;font-weight:800;color:#191919;">${durationLabel} Scholarship</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;color:#666666;">Covered Period</td>
              <td align="right" style="padding:10px 18px;border-bottom:1px solid #ECE7DC;font-size:13px;font-weight:700;color:#F44336;">${escapeHtml(periodText)}</td>
            </tr>
            <tr>
              <td style="padding:10px 18px;font-size:13px;color:#666666;">Inclusions</td>
              <td align="right" style="padding:10px 18px;font-size:12.5px;font-weight:700;color:#191919;">Live Zoom Q&amp;A + Podcast + Media Vault</td>
            </tr>
          </table>

          <!-- Next Steps -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-radius:12px;overflow:hidden;margin-bottom:18px;">
            <tr>
              <td style="padding:12px 18px;background:#F4F1E8;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                Your Next Steps
              </td>
            </tr>
            <tr>
              <td style="padding:14px 18px;font-size:13px;line-height:1.7;color:#333333;">
                <p style="margin:0 0 8px;"><strong>1. Activate Your Vault:</strong> Visit <a href="${escapeHtml(portalUrl)}" style="color:#F44336;font-weight:700;text-decoration:none;">${escapeHtml(portalUrl)}</a> and sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and credential above.</p>
                <p style="margin:0 0 8px;"><strong>2. Attend Your Live ${isSingleMonth ? "Session" : "Sessions"}:</strong> Watch your inbox for your Zoom link and schedule reminders ahead of each teaching.</p>
                <p style="margin:0;"><strong>3. Honor Exclusivity:</strong> Your token is permanently bound to your email and one active device. Sharing your token or attempting to record sessions will automatically revoke your scholarship.</p>
              </td>
            </tr>
          </table>

          <!-- Mandatory Attendance & Commitment Policy -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFF4EC;border:1px solid #FFBE98;border-left:4px solid #191919;border-radius:12px;margin-bottom:18px;">
            <tr>
              <td style="padding:16px 18px;font-size:12.5px;line-height:1.65;color:#191919;">
                <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                  Attendance &amp; Commitment Policy (Conditional Award)
                </p>
                <p style="margin:0 0 8px;">${attendanceClause}</p>
                <p style="margin:0;">
                  <strong>Unavoidable Absence Protocol:</strong> If an urgent situation prevents you from attending a live session, you must email <a href="mailto:thevineglobal1@gmail.com?subject=Scholarship%20Absence%20Request" style="color:#F44336;font-weight:700;text-decoration:none;">thevineglobal1@gmail.com</a> <strong>before the session begins</strong> to request formal permission so our team is aware.
                </p>
              </td>
            </tr>
          </table>

          ${buildSignOff()}
        </td>
      </tr>
      ${buildBrandedFooter(false)}
    </table>
  </body>
</html>`,
  };
}

/**
 * Branded Email #3: Scholarship Award Notification (Automatically routes Monthly 1/Multi-Month vs Annual)
 */
export function buildScholarshipAwardEmail(
  data: ScholarshipAwardData,
  portalUrl: string,
  whatsappCommunityUrl?: string
): {
  subject: string;
  html: string;
} {
  if (data.tier === "monthly") {
    return buildMonthlyScholarshipAwardEmail(data, portalUrl);
  }

  const isAnnual = true;
  const tierLabel = "Annual Mentorship Scholarship (12 Months)";

  return {
    subject: `Congratulations! You Have Been Awarded a Scholarship to The Ordered Life`,
    html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      ${buildBrandedHeader("Scholarship Award Pass", "Congratulations, You Have Been Awarded a Scholarship", "The Upgrade Academy Scholarship Fund")}
      <tr>
        <td style="padding:30px 32px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
            Dear <strong>${escapeHtml(data.fullName)}</strong>,
          </p>
          <p style="margin:0 0 6px;font-size:14.5px;line-height:1.7;color:#333333;">
            We are delighted to inform you that Dr. Joshua Agunbiade and The Upgrade Academy Admissions Team have awarded you a <strong>${escapeHtml(tierLabel)}</strong> for <strong>The Ordered Life</strong>. You have full member access to live Zoom teachings, podcast sessions, and our Private Recorded Media Vault.
          </p>

          ${buildCredentialPass("Personal Scholarship Vault Credential", data.accessToken, portalUrl)}

          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F3;border:1px solid #E5E0D5;border-radius:12px;overflow:hidden;margin-bottom:18px;">
            <tr>
              <td style="padding:12px 18px;background:#F4F1E8;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                Your Next Steps
              </td>
            </tr>
            <tr>
              <td style="padding:14px 18px;font-size:13px;line-height:1.7;color:#333333;">
                <p style="margin:0 0 8px;"><strong>1. Activate Your Vault:</strong> Visit <a href="${escapeHtml(portalUrl)}" style="color:#F44336;font-weight:700;text-decoration:none;">${escapeHtml(portalUrl)}</a> and sign in with your registered email (<strong>${escapeHtml(data.email)}</strong>) and credential above.</p>
                <p style="margin:0 0 8px;"><strong>2. Attend Live Sessions Consistently:</strong> Watch your inbox for your monthly Zoom link and schedule reminders ahead of each teaching.</p>
                <p style="margin:0;"><strong>3. Honor Exclusivity:</strong> Your token is permanently bound to your email and one active device. Sharing your token or attempting to record sessions will automatically revoke your scholarship.</p>
              </td>
            </tr>
          </table>

          <!-- Mandatory Attendance & Commitment Policy -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFF4EC;border:1px solid #FFBE98;border-left:4px solid #191919;border-radius:12px;margin-bottom:20px;">
            <tr>
              <td style="padding:16px 18px;font-size:12.5px;line-height:1.65;color:#191919;">
                <p style="margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#F44336;">
                  Attendance &amp; Commitment Policy (Conditional Award)
                </p>
                <p style="margin:0 0 8px;">
                  ${
                    isAnnual
                      ? "Your <strong>Annual Scholarship</strong> is conditional and strictly tied to active participation. Failure to consistently attend live monthly sessions without prior permission will result in the <strong>revocation of your scholarship and Media Vault access</strong>."
                      : "Your <strong>Monthly Scholarship</strong> is conditional and strictly tied to active participation. If you fail to attend the live session for your awarded month without prior permission, your scholarship <strong>expires automatically</strong>."
                  }
                </p>
                <p style="margin:0;">
                  <strong>Unavoidable Absence Protocol:</strong> If an urgent situation prevents you from attending a live session, you must email <a href="mailto:thevineglobal1@gmail.com?subject=Scholarship%20Absence%20Request" style="color:#F44336;font-weight:700;text-decoration:none;">thevineglobal1@gmail.com</a> <strong>before the session begins</strong> to request formal permission so our team is aware.
                </p>
              </td>
            </tr>
          </table>

          ${
            isAnnual && whatsappCommunityUrl
              ? `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFF4EC;border:1px solid #FFBE98;border-radius:12px;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <p style="margin:0 0 5px;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#191919;">Annual Scholar Benefit</p>
                      <p style="margin:0 0 12px;font-size:13px;color:#333333;">Join the exclusive Annual Members WhatsApp Accountability Community below:</p>
                      <a href="${escapeHtml(whatsappCommunityUrl)}" style="display:inline-block;background:#191919;color:#F4F1E8;text-decoration:none;font-weight:700;font-size:12.5px;padding:11px 18px;border-radius:9px;">
                        Join Annual WhatsApp Community &rarr;
                      </a>
                    </td>
                  </tr>
                </table>`
              : ""
          }

          ${buildSignOff()}
        </td>
      </tr>
      ${buildBrandedFooter(false)}
    </table>
  </body>
</html>`,
  };
}
