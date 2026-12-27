export type PlanId = "monthly" | "full-year";

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge: string;
  priceNaira: number;
  originalPriceNaira?: number;
  amountKobo: number;
  cadence: string;
  subLabel: string;
  description: string;
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
  footnote: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    name: "Monthly Plan",
    badge: "Special Cohort Rate • Save 25%",
    priceNaira: 7500,
    originalPriceNaira: 10000,
    amountKobo: 750000,
    cadence: "/ month",
    subLabel: "Reduced from ₦10,000 standard monthly rate",
    description:
      "Commit one month at a time with access to that month's live Zoom teaching, podcast session, and private replay vault.",
    highlighted: false,
    features: [
      "1 Live Interactive Zoom Q&A Session",
      "1 Monthly Deep-Dive Podcast Session",
      "Private Token Access to Paid Month's Recordings (24–48 hrs post-live)",
      "Monthly Accountability Prompts via Email",
    ],
    ctaLabel: "Select Monthly Plan",
    footnote:
      "Note: The exclusive WhatsApp community group is reserved for Annual Plan members.",
  },
  {
    id: "full-year",
    name: "Annual Plan",
    badge: "Best Value • Complete 12 Months",
    priceNaira: 90000,
    originalPriceNaira: 120000,
    amountKobo: 9000000,
    cadence: "/ year",
    subLabel: "₦7,500/month equivalent • Save ₦30,000 vs standard rate",
    description:
      "Uninterrupted 12-month mentorship access, including every live session, every podcast, the complete private recorded library, and our exclusive WhatsApp community.",
    highlighted: true,
    features: [
      "All 12 Live Monthly Zoom Q&A Sessions",
      "All 12 Monthly Deep-Dive Podcast Sessions",
      "Full 12-Month Token Access to the Private Recorded Library",
      "Priority Access to Prior Recordings (if joining mid-year)",
      "Exclusive WhatsApp Community & Accountability Group (Annual Only)",
    ],
    ctaLabel: "Claim Annual Access",
    footnote:
      "7-day full refund guarantee if no sessions or recordings have been accessed.",
  },
];

export function getPlanById(id: PlanId): PricingPlan {
  return PRICING_PLANS.find((p) => p.id === id) ?? PRICING_PLANS[1];
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
