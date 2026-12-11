import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "End Semester Exam Timetable",
  description: "End Semester regular, supplementary, Honours, Minor and Ph.D. coursework timetables at SJCET Palai.",
  path: "/exam-timetable",
});

export default function ExamTimetablePage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="End Semester Examination Timetables"
        subtitle="Detailed End Semester Regular, Supplementary, Honours/Minor, and PhD coursework timetables."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Timetables" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.timetables} />
      </section>
    </SiteShell>
  );
}

