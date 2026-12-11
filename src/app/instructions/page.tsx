import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Examination Instructions",
  description: "Examination rules for candidates, scribe use, grace marks claims and conduct at SJCET Palai.",
  path: "/instructions",
});

export default function InstructionsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="Candidate Instructions & Guidelines"
        subtitle="Rules for candidates, scribe usage, grace marks claims, and examination conduct."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Instructions" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.instructions} />
      </section>
    </SiteShell>
  );
}

