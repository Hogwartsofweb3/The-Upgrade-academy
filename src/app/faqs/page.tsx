import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | The Upgrade Academy",
  description:
    "Full answers on recordings, pro-rata refunds, digital certificates, tuition plans, and live sessions for The Ordered Life.",
};

export default function FaqsPage() {
  return (
    <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/65 transition-colors hover:text-vermilion"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <FaqSection previewOnly={false} />

        <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-charcoal p-6 text-warm-white sm:flex-row sm:p-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-peach">
                Ready to Begin?
              </p>
              <h2 className="mt-1 text-xl font-extrabold">
                Secure Your Seat in The Ordered Life
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/scholarship"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-warm-white/25 px-4 text-xs font-bold text-warm-white hover:bg-warm-white/10"
              >
                <GraduationCap className="h-4 w-4 text-peach" />
                <span>Scholarship</span>
              </Link>
              <Link
                href="/#apply"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-vermilion px-5 text-xs font-extrabold text-warm-white hover:bg-vermilion-dark"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
