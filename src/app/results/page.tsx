import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Examination Results",
  description: "SJCET Palai examination results: regular, supplementary, Honours, Minor, revaluation and retest notifications.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow="Autonomous Examination Cell"
        title="Examination Results"
        subtitle="Published Regular, Supplementary, Honours, Minor, Revaluation, and Retest result notifications."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Results" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.results} />
      </section>
    </SiteShell>
  );
}

