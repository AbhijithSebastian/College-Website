import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = {
  title: "Exam Calendar",
  description:
    "Semester-wise autonomous examination calendars and slot schedules at SJCET Palai.",
};

export default function ExamCalendarPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="Examination Calendar"
        subtitle="Semester-wise autonomous examination calendars and slot schedules."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Exam Calendar" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.calendars} />
      </section>
    </SiteShell>
  );
}

