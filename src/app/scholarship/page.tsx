import type { Metadata } from "next";
import { ScholarshipPageClient } from "@/components/ScholarshipPageClient";

export const metadata: Metadata = {
  title: "Scholarship Application | The Upgrade Academy",
  description:
    "Apply for a Monthly or Annual mentorship scholarship for The Ordered Life at The Upgrade Academy.",
};

export default function ScholarshipPage() {
  return <ScholarshipPageClient />;
}
