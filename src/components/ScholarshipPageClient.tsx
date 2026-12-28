"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";

const ELIGIBILITY_CRITERIA = [
  {
    num: "01",
    title: "Demonstrated Financial Need",
    detail:
      "You genuinely desire structured mentorship under The Ordered Life but are currently unable to afford full tuition.",
  },
  {
    num: "02",
    title: "Proven Hunger & Attendance Commitment",
    detail:
      "You commit to attending live monthly Zoom sessions, engaging with podcasts, and executing accountability prompts consistently.",
  },
  {
    num: "03",
    title: "Strict Non-Sharing Exclusivity Pledge",
    detail:
      "Scholarship access tokens are pre-bound to your email and single device. Sharing your code, Zoom link, or recordings results in immediate permanent revocation.",
  },
] as const;

export function ScholarshipPageClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [tier, setTier] = useState<"monthly" | "full-year">("monthly");
  const [intent, setIntent] = useState("");
  const [statement, setStatement] = useState("");
  const [pledge, setPledge] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      whatsapp.replace(/[^\d+]/g, "").length < 8 ||
      intent.trim().length < 20 ||
      statement.trim().length < 30
    ) {
      setError(
        "Please complete all required fields, including your intent for joining and personal statement (at least a few sentences)."
      );
      return;
    }

    if (!pledge) {
      setError(
        "Please confirm the Non-Sharing Exclusivity & Attendance Pledge to submit."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/scholarship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          tier,
          intent: intent.trim(),
          statement: statement.trim(),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Unable to submit scholarship application.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please retry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-charcoal/18 bg-white px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 focus:border-vermilion focus:outline-none focus:ring-2 focus:ring-vermilion/20";

  return (
    <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/65 transition-colors hover:text-vermilion"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to The Ordered Life</span>
          </Link>

          {/* Header */}
          <div className="mt-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-peach">
              <GraduationCap className="h-3.5 w-3.5 text-vermilion" />
              The Upgrade Academy Scholarship Fund
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              Apply for a Cohort Scholarship
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Dr. Joshua Agunbiade awards limited Monthly and Annual
              scholarships to disciplined, growth-minded applicants who have a
              genuine financial need. Approved scholars receive a personal,
              non-transferable access token via email.
            </p>
          </div>

          {/* Eligibility Criteria */}
          <section className="mt-8 rounded-2xl border border-charcoal/12 bg-warm-white-pure p-5 sm:p-7">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-vermilion">
              Eligibility Criteria
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {ELIGIBILITY_CRITERIA.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl border border-charcoal/10 bg-white p-4"
                >
                  <span className="text-xs font-extrabold text-vermilion">
                    {item.num}
                  </span>
                  <h3 className="mt-1.5 text-sm font-extrabold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Scholarship Application Form */}
          <section className="mt-8 overflow-hidden rounded-3xl border border-charcoal/12 bg-warm-white-pure shadow-[0_14px_40px_rgba(25,25,25,0.06)]">
            <div className="bg-charcoal px-6 py-4 text-warm-white sm:px-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-peach">
                Scholarship Application Form
              </p>
              <p className="mt-0.5 text-sm font-bold">
                Reviewed directly by Dr. Joshua Agunbiade&apos;s Admissions Team
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center sm:p-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-vermilion/12 text-vermilion">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-charcoal">
                  Scholarship Application Received
                </h2>
                <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-charcoal/75">
                  Thank you, <strong>{fullName}</strong>. Your application has
                  been sent to our review team. If awarded a scholarship, you
                  will receive a branded award email at <strong>{email}</strong>{" "}
                  containing your personal, single-device access token and next
                  steps.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/"
                    className="inline-flex h-11 items-center justify-center rounded-xl bg-charcoal px-5 text-sm font-bold text-warm-white hover:bg-vermilion"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
                {error && (
                  <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-vermilion/30 bg-vermilion/8 p-4 text-sm text-charcoal">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sch-name"
                      className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                    >
                      Full Name <span className="text-vermilion">*</span>
                    </label>
                    <input
                      id="sch-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sch-email"
                      className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                    >
                      Email Address <span className="text-vermilion">*</span>
                    </label>
                    <input
                      id="sch-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sch-whatsapp"
                      className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                    >
                      WhatsApp Number <span className="text-vermilion">*</span>
                    </label>
                    <input
                      id="sch-whatsapp"
                      type="tel"
                      required
                      placeholder="+234 801 234 5678"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sch-tier"
                      className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                    >
                      Scholarship Tier Requested{" "}
                      <span className="text-vermilion">*</span>
                    </label>
                    <select
                      id="sch-tier"
                      value={tier}
                      onChange={(e) =>
                        setTier(
                          e.target.value === "full-year" ? "full-year" : "monthly"
                        )
                      }
                      className={inputClass}
                    >
                      <option value="monthly">Monthly Scholarship</option>
                      <option value="full-year">Annual Scholarship (12 Months)</option>
                    </select>
                  </div>
                </div>

                {/* Intent for Joining */}
                <div className="mt-5">
                  <label
                    htmlFor="sch-intent"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Intent for Joining The Ordered Life{" "}
                    <span className="text-vermilion">*</span>
                  </label>
                  <textarea
                    id="sch-intent"
                    rows={3}
                    required
                    placeholder="What specific areas of your vision, discipline, relationships, or leadership do you intend to transform through this mentorship?"
                    value={intent}
                    onChange={(e) => setIntent(e.target.value)}
                    className={inputClass}
                  />
                </div>

                {/* Personal Statement for Scholarship */}
                <div className="mt-5">
                  <label
                    htmlFor="sch-statement"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                  >
                    Personal Statement (Why You Are Applying &amp; Need Financial
                    Support) <span className="text-vermilion">*</span>
                  </label>
                  <textarea
                    id="sch-statement"
                    rows={4}
                    required
                    placeholder="Share honestly why you are applying for a scholarship, your current circumstances, and how you plan to commit to every session."
                    value={statement}
                    onChange={(e) => setStatement(e.target.value)}
                    className={inputClass}
                  />
                </div>

                {/* Exclusivity Pledge */}
                <label className="mt-5 flex items-start gap-3 rounded-xl border border-peach bg-peach/20 p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pledge}
                    onChange={(e) => setPledge(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-vermilion shrink-0"
                  />
                  <span className="text-xs leading-relaxed text-charcoal/85">
                    I understand that if awarded a scholarship, my access token
                    is strictly personal, bound to my registered email and single
                    device, and may never be shared. Any unauthorized sharing or
                    recording attempt will permanently revoke my access.
                  </span>
                </label>

                <div className="mt-7">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white shadow-[0_10px_28px_rgba(244,67,54,0.28)] transition-all hover:bg-vermilion-dark disabled:opacity-60 sm:text-base"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        <span>Submit Scholarship Application</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
