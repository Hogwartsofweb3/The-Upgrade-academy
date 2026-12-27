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
    badge: "Flexible Monthly Access",
    priceNaira: 7500,
    amountKobo: 750000,
    cadence: "/ month",
    subLabel: "Pay-as-you-go monthly rhythm (₦90,000 across 12 months)",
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
    badge: "Best Value • Save 11.1% (₦10,000)",
    priceNaira: 80000,
    originalPriceNaira: 90000,
    amountKobo: 8000000,
    cadence: "/ year",
    subLabel: "11.11% off vs paying ₦7,500/month (₦90,000/yr)",
    description:
      "Uninterrupted 12-month mentorship access, including every live session, every podcast, the complete private recorded library, and our exclusive WhatsApp community.",
    highlighted: true,
    features: [
      "All 12 Live Monthly Zoom Q&A Sessions",
      "All 12 Monthly Deep-Dive Podcast Sessions",
      "Full 12-Month Token Access to the Private Recorded Library",
      "Priority Access to Prior Recordings (if joining mid-year)",
      "Exclusive WhatsApp Community & Accountability Group (Annual Only)",
      "Digital Certificate of Completion (for 12/12 session attendance)",
    ],
    ctaLabel: "Claim Annual Access",
    footnote:
      "One-time annual payment saving you ₦10,000 (11.11%) compared to monthly renewals.",
  },
];

export function getPlanById(id: PlanId): PricingPlan {
  return PRICING_PLANS.find((p) => p.id === id) ?? PRICING_PLANS[1];
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
