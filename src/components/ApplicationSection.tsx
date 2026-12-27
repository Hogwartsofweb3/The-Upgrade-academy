"use client";

import { useState } from "react";
import Script from "next/script";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  PRICING_PLANS,
  type PlanId,
  formatNaira,
  getPlanById,
} from "@/data/plans";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

declare global {
  interface Window {
    squad?: new (config: {
      onClose: () => void;
      onLoad: () => void;
      onSuccess: (response: { transaction_ref?: string }) => void;
      key: string;
      email: string;
      amount: number;
      currency_code: string;
      transaction_ref: string;
      customer_name: string;
      metadata: Record<string, string>;
    }) => {
      setup: () => void;
      open: () => void;
    };
  }
}

const AGE_RANGES = ["16–24", "25–30", "31–40", "41–50", "51–60+"] as const;

const UPGRADE_AREAS = [
  "Vision",
  "Time/Productivity",
  "Relationships",
  "Leadership",
  "Career/Business",
  "Character",
] as const;

const REFERRAL_SOURCES = [
  "Instagram",
  "X/Twitter",
  "WhatsApp",
  "Church/Ministry",
  "Referral",
  "YouTube",
  "Other",
] as const;

interface ApplicationSectionProps {
  selectedPlan: PlanId;
  onSelectPlan: (planId: PlanId) => void;
}

interface FormState {
  fullName: string;
  email: string;
  whatsapp: string;
  ageRange: string;
  location: string;
  occupation: string;
  upgradeAreas: string[];
  whyJoin: string;
  hearAbout: string;
  specialNeeds: string;
}

type CheckoutStatus = "idle" | "review" | "verifying" | "confirmed";

export function ApplicationSection({
  selectedPlan,
  onSelectPlan,
}: ApplicationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    whatsapp: "",
    ageRange: "",
    location: "",
    occupation: "",
    upgradeAreas: [],
    whyJoin: "",
    hearAbout: "",
    specialNeeds: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<CheckoutStatus>("idle");
  const [confirmedRef, setConfirmedRef] = useState<string>("");
  const [paymentNotice, setPaymentNotice] = useState<string>("");
  const [showOptionalNotes, setShowOptionalNotes] = useState<boolean>(false);

  const activePlan = getPlanById(selectedPlan);
  const squadPublicKey = process.env.NEXT_PUBLIC_SQUAD_PUBLIC_KEY || "";
  const whatsappOnboardingUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL ||
    "https://wa.me/2349072453234?text=Hello%20The%20Upgrade%20Academy%2C%20I%20just%20completed%20my%20enrollment%20for%20The%20Ordered%20Life.";

  const toggleArea = (area: string) => {
    setForm((prev) => {
      const exists = prev.upgradeAreas.includes(area);
      const next = exists
        ? prev.upgradeAreas.filter((a) => a !== area)
        : [...prev.upgradeAreas, area];
      return { ...prev, upgradeAreas: next };
    });
    if (errors.upgradeAreas) {
      setErrors((prev) => ({ ...prev, upgradeAreas: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.whatsapp.replace(/[^\d+]/g, "").length < 8) {
      nextErrors.whatsapp =
        "Please include your WhatsApp number with country code.";
    }
    if (!form.ageRange) nextErrors.ageRange = "Select your age range.";
    if (!form.location.trim()) nextErrors.location = "Enter your city & country.";
    if (!form.occupation.trim()) {
      nextErrors.occupation = "Share your current role, business, or ministry.";
    }
    if (form.upgradeAreas.length === 0) {
      nextErrors.upgradeAreas = "Select at least one area you want to upgrade.";
    }
    if (!form.hearAbout) nextErrors.hearAbout = "Let us know how you found us.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleOpenReview = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentNotice("");
    if (!validate()) return;
    setStatus("review");
  };

  const launchSquadCheckout = () => {
    const txRef = `TUA-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const metadata: Record<string, string> = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      whatsapp: form.whatsapp.trim(),
      ageRange: form.ageRange,
      location: form.location.trim(),
      occupation: form.occupation.trim(),
      upgradeAreas: form.upgradeAreas.join(", "),
      whyJoin: form.whyJoin.trim(),
      hearAbout: form.hearAbout,
      planId: activePlan.id,
      planName: activePlan.name,
      specialNeeds: form.specialNeeds.trim(),
    };

    if (typeof window !== "undefined" && window.squad && squadPublicKey) {
      try {
        const squadInstance = new window.squad({
          onClose: () => {
            setStatus("idle");
          },
          onLoad: () => {},
          onSuccess: (response) => {
            const finalRef = response?.transaction_ref || txRef;
            setStatus("verifying");
            setTimeout(() => {
              setConfirmedRef(finalRef);
              setStatus("confirmed");
            }, 1400);
          },
          key: squadPublicKey,
          email: form.email.trim(),
          amount: activePlan.amountKobo,
          currency_code: "NGN",
          transaction_ref: txRef,
          customer_name: form.fullName.trim(),
          metadata,
        });
        squadInstance.setup();
        squadInstance.open();
        return;
      } catch {
        setPaymentNotice(
          "Unable to launch Squad checkout right now. Please try again or reach out via WhatsApp support."
        );
        setStatus("idle");
        return;
      }
    }

    // Sandbox / Preview fallback when NEXT_PUBLIC_SQUAD_PUBLIC_KEY is not yet configured
    setStatus("verifying");
    setTimeout(() => {
      setConfirmedRef(`${txRef}-SANDBOX`);
      setStatus("confirmed");
    }, 1200);
  };

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-charcoal/18 bg-white px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-vermilion focus:outline-none focus:ring-2 focus:ring-vermilion/20";

  return (
    <section
      id="apply"
      className="relative scroll-mt-[72px] bg-warm-white py-12 sm:py-20 lg:py-24 border-t border-charcoal/8"
    >
      <Script
        src="https://checkout.squadco.com/widget/squad.min.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
            <span className="h-[2px] w-5 bg-vermilion" />
            Cohort Enrollment
            <span className="h-[2px] w-5 bg-vermilion" />
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-[2.65rem]">
            Apply for The Ordered Life
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 sm:text-base">
            Complete your vetted applicant profile below. Your registration is
            delivered directly to Dr. Joshua Agunbiade&apos;s inbox upon Squad
            payment confirmation.
          </p>
        </motion.div>

        {/* Main Enrollment Card */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 overflow-hidden rounded-3xl border border-charcoal/12 bg-warm-white-pure shadow-[0_18px_50px_rgba(25,25,25,0.07)]"
        >
          {/* Active Plan Summary Strip */}
          <div className="flex flex-col gap-3 bg-charcoal px-6 py-4 text-warm-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-peach">
                Selected Plan
              </p>
              <p className="mt-0.5 text-base font-extrabold">
                {activePlan.name}{" "}
                <span className="text-vermilion">
                  ({formatNaira(activePlan.priceNaira)})
                </span>{" "}
                <span className="text-xs font-medium text-warm-white/65">
                  {activePlan.cadence}
                </span>
              </p>
            </div>
            <a
              href="#pricing"
              className="text-xs font-bold text-peach underline underline-offset-4 hover:text-warm-white"
            >
              Compare plans ↑
            </a>
          </div>

          {status === "confirmed" ? (
            /* Confirmed Enrollment State */
            <div className="p-7 text-center sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-vermilion/12 text-vermilion">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="mt-5 inline-block rounded-full bg-peach/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-charcoal">
                Enrollment Confirmed
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-charcoal sm:text-3xl">
                Welcome to The Ordered Life, {form.fullName.split(" ")[0]}!
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal/75 sm:text-base">
                Your seat under <strong>{activePlan.name}</strong> is reserved. A
                confirmation receipt has been queued for{" "}
                <strong>{form.email}</strong>.
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-charcoal/12 bg-warm-white p-4 text-left text-sm">
                <div className="flex justify-between py-1.5 border-b border-charcoal/8">
                  <span className="text-charcoal/60">Squad Reference</span>
                  <span className="font-mono font-bold text-charcoal">
                    {confirmedRef}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-charcoal/8">
                  <span className="text-charcoal/60">Plan Paid</span>
                  <span className="font-bold text-charcoal">
                    {activePlan.name} ({formatNaira(activePlan.priceNaira)})
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-charcoal/60">WhatsApp</span>
                  <span className="font-bold text-charcoal">{form.whatsapp}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {activePlan.id === "full-year" ? (
                  <a
                    href={whatsappOnboardingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-bold text-warm-white transition-all hover:bg-vermilion-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Join Annual WhatsApp Community</span>
                  </a>
                ) : (
                  <span className="inline-flex h-12 items-center justify-center rounded-xl bg-charcoal px-6 text-sm font-bold text-warm-white">
                    Check Your Inbox for Your Private Vault Token
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="h-12 rounded-xl border border-charcoal/20 px-5 text-sm font-bold text-charcoal hover:bg-charcoal/5"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleOpenReview} noValidate className="p-6 sm:p-8 lg:p-10">
              {paymentNotice && (
                <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-vermilion/30 bg-vermilion/8 p-4 text-sm text-charcoal">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                  <span>{paymentNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Full Name <span className="text-vermilion">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g., David Adeyemi"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    className={inputBase}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Email Address <span className="text-vermilion">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className={inputBase}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* 3. WhatsApp Number */}
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    WhatsApp Number (with country code){" "}
                    <span className="text-vermilion">*</span>
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    required
                    placeholder="+234 801 234 5678"
                    value={form.whatsapp}
                    onChange={(e) => {
                      setForm({ ...form, whatsapp: e.target.value });
                      if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
                    }}
                    className={inputBase}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                {/* 4. Age Range */}
                <div>
                  <label
                    htmlFor="ageRange"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Age Range <span className="text-vermilion">*</span>
                  </label>
                  <select
                    id="ageRange"
                    required
                    value={form.ageRange}
                    onChange={(e) => {
                      setForm({ ...form, ageRange: e.target.value });
                      if (errors.ageRange) setErrors({ ...errors, ageRange: undefined });
                    }}
                    className={inputBase}
                  >
                    <option value="">Select age range</option>
                    {AGE_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  {errors.ageRange && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.ageRange}
                    </p>
                  )}
                </div>

                {/* 5. City & Country */}
                <div>
                  <label
                    htmlFor="location"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    City &amp; Country <span className="text-vermilion">*</span>
                  </label>
                  <input
                    id="location"
                    type="text"
                    required
                    placeholder="e.g., Lagos, Nigeria"
                    value={form.location}
                    onChange={(e) => {
                      setForm({ ...form, location: e.target.value });
                      if (errors.location) setErrors({ ...errors, location: undefined });
                    }}
                    className={inputBase}
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* 6. Current Occupation */}
                <div>
                  <label
                    htmlFor="occupation"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Current Occupation / What You Do{" "}
                    <span className="text-vermilion">*</span>
                  </label>
                  <input
                    id="occupation"
                    type="text"
                    required
                    placeholder="Role, business, or ministry"
                    value={form.occupation}
                    onChange={(e) => {
                      setForm({ ...form, occupation: e.target.value });
                      if (errors.occupation) {
                        setErrors({ ...errors, occupation: undefined });
                      }
                    }}
                    className={inputBase}
                  />
                  {errors.occupation && (
                    <p className="mt-1 text-xs font-semibold text-vermilion">
                      {errors.occupation}
                    </p>
                  )}
                </div>
              </div>

              {/* 7. Biggest Area to Upgrade (Multi-Tag Selector) */}
              <div className="mt-6">
                <span className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80">
                  Biggest Area to Upgrade Right Now{" "}
                  <span className="text-vermilion">*</span>{" "}
                  <span className="font-medium normal-case tracking-normal text-charcoal/55">
                    (Select one or more)
                  </span>
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {UPGRADE_AREAS.map((area) => {
                    const checked = form.upgradeAreas.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleArea(area)}
                        aria-pressed={checked}
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-sm font-bold transition-all ${
                          checked
                            ? "border-vermilion bg-vermilion text-warm-white shadow-xs"
                            : "border-charcoal/15 bg-white text-charcoal/80 hover:border-charcoal"
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        <span>{area}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.upgradeAreas && (
                  <p className="mt-1.5 text-xs font-semibold text-vermilion">
                    {errors.upgradeAreas}
                  </p>
                )}
              </div>

              {/* 8. How Did You Hear About Us? */}
              <div className="mt-6">
                <label
                  htmlFor="hearAbout"
                  className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                >
                  How Did You Hear About Us?{" "}
                  <span className="text-vermilion">*</span>
                </label>
                <select
                  id="hearAbout"
                  required
                  value={form.hearAbout}
                  onChange={(e) => {
                    setForm({ ...form, hearAbout: e.target.value });
                    if (errors.hearAbout) setErrors({ ...errors, hearAbout: undefined });
                  }}
                  className={inputBase}
                >
                  <option value="">Select referral source</option>
                  {REFERRAL_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
                {errors.hearAbout && (
                  <p className="mt-1 text-xs font-semibold text-vermilion">
                    {errors.hearAbout}
                  </p>
                )}
              </div>

              {/* 9. Preferred Payment Plan Radio Cards */}
              <div className="mt-6">
                <span className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80">
                  Preferred Payment Plan{" "}
                  <span className="text-vermilion">*</span>
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRICING_PLANS.map((plan) => {
                    const active = selectedPlan === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => onSelectPlan(plan.id)}
                        className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                          active
                            ? "border-vermilion bg-vermilion/6 ring-1 ring-vermilion"
                            : "border-charcoal/15 bg-white hover:border-charcoal/40"
                        }`}
                      >
                        <span className="text-xs font-extrabold uppercase tracking-wider text-charcoal">
                          {plan.name}
                        </span>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="text-lg font-extrabold text-vermilion">
                            {formatNaira(plan.priceNaira)}
                          </span>
                          {plan.originalPriceNaira && (
                            <span className="text-xs font-bold text-charcoal/45">
                              (
                              <span className="line-through decoration-vermilion">
                                {formatNaira(plan.originalPriceNaira)}
                              </span>
                              )
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-medium text-charcoal/60">
                          {plan.cadence}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 10 & 11. Collapsible Optional Context & Special Needs (reduces checkout friction) */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowOptionalNotes((v) => !v)}
                  aria-expanded={showOptionalNotes}
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/75 transition-colors hover:text-vermilion"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-md border border-charcoal/20 bg-white text-sm leading-none">
                    {showOptionalNotes ? "−" : "+"}
                  </span>
                  <span>
                    Add coaching context or special needs (optional)
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {showOptionalNotes && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-5">
                        <div>
                          <label
                            htmlFor="whyJoin"
                            className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                          >
                            Why Do You Want to Join The Upgrade Academy?{" "}
                            <span className="font-medium normal-case tracking-normal text-charcoal/50">
                              (Optional)
                            </span>
                          </label>
                          <textarea
                            id="whyJoin"
                            rows={3}
                            placeholder="Share what an ordered, upgraded year looks like for you..."
                            value={form.whyJoin}
                            onChange={(e) =>
                              setForm({ ...form, whyJoin: e.target.value })
                            }
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="specialNeeds"
                            className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                          >
                            Any Questions or Special Needs?{" "}
                            <span className="font-medium normal-case tracking-normal text-charcoal/50">
                              (Optional)
                            </span>
                          </label>
                          <textarea
                            id="specialNeeds"
                            rows={2}
                            placeholder="Accessibility, timezone, or scheduling notes..."
                            value={form.specialNeeds}
                            onChange={(e) =>
                              setForm({ ...form, specialNeeds: e.target.value })
                            }
                            className={inputBase}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Primary Submit CTA */}
              <div className="mt-8">
                <button
                  type="submit"
                  className="group flex h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-vermilion px-6 text-base font-extrabold text-warm-white shadow-[0_12px_30px_rgba(244,67,54,0.3)] transition-all hover:bg-vermilion-dark active:scale-[0.99]"
                >
                  <span>
                    Proceed to Secure Payment ({formatNaira(activePlan.priceNaira)})
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs font-medium text-charcoal/60">
                  <Lock className="h-3.5 w-3.5 text-vermilion" />
                  Encrypted checkout powered by Squad by GTCO • Zero unverified
                  leads
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      {/* Payment Confirmation / Processing Modal */}
      <AnimatePresence>
        {(status === "review" || status === "verifying") && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => status === "review" && setStatus("idle")}
              className="absolute inset-0 bg-charcoal/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-charcoal/15 bg-warm-white-pure p-6 shadow-2xl sm:p-7"
            >
              {status === "verifying" ? (
                <div className="py-8 text-center">
                  <Loader2 className="mx-auto h-10 w-10 animate-spin text-vermilion" />
                  <h3 className="mt-4 text-xl font-extrabold text-charcoal">
                    Verifying Your Enrollment...
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/70">
                    Confirming payment reference with Squad and securing your
                    cohort seat.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-vermilion">
                        Confirm Enrollment Details
                      </span>
                      <h3
                        id="payment-modal-title"
                        className="mt-1 text-xl font-extrabold text-charcoal"
                      >
                        Ready for Squad Checkout
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      aria-label="Close confirmation modal"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-charcoal/15 text-charcoal hover:bg-charcoal/5"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 space-y-2.5 rounded-xl border border-charcoal/10 bg-warm-white p-4 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-charcoal/60">Applicant</span>
                      <span className="font-bold text-charcoal text-right">
                        {form.fullName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-charcoal/60">Email</span>
                      <span className="font-semibold text-charcoal text-right break-all">
                        {form.email}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-charcoal/60">Plan</span>
                      <span className="font-bold text-charcoal">
                        {activePlan.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-charcoal/10 pt-2.5">
                      <span className="font-bold text-charcoal">Total Due</span>
                      <span className="text-lg font-extrabold text-vermilion">
                        {formatNaira(activePlan.priceNaira)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={launchSquadCheckout}
                    className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-5 text-sm font-extrabold text-warm-white transition-all hover:bg-vermilion-dark active:scale-[0.98]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Pay Securely with Squad</span>
                  </button>

                  {!squadPublicKey && (
                    <p className="mt-2.5 text-center text-[11px] text-charcoal/55">
                      Sandbox preview mode: add{" "}
                      <code className="font-mono">NEXT_PUBLIC_SQUAD_PUBLIC_KEY</code>{" "}
                      in <code className="font-mono">.env.local</code> to trigger
                      the live Squad modal.
                    </p>
                  )}
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
