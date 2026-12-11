import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Examination Forms",
  description: "Downloadable examination and claim forms from the SJCET Palai Controller of Examinations.",
  path: "/forms",
});

export default function ExamFormsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="Examination Forms"
        subtitle="Downloadable claim and examination administration forms."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Forms" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.forms} />
      </section>
    </SiteShell>
  );
}

