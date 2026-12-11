import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Series Exam Schedules",
  description: "First and second internal exam and retest schedules for B.Tech, M.Tech, MBA, MCA and Integrated MCA at SJCET Palai.",
  path: "/series-exam",
});

export default function SeriesExamPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="Series & Internal Examination Schedules"
        subtitle="First & Second Internal Examination and Retest schedules across B.Tech, M.Tech, MBA, MCA, and Integrated MCA."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Series Exam" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.seriesExams} />
      </section>
    </SiteShell>
  );
}

