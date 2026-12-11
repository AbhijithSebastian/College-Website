import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { EXAM_CELL_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Exam Notifications",
  description: "SJCET Palai examination notifications: registration notices, laboratory exams, valuation schedules and updates.",
  path: "/exams",
});

export default function ExamsNotificationsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Autonomous Examination Cell"
        title="Examination Notifications"
        subtitle="Registration notices, laboratory examination schedules, valuation schedules, and rescheduling updates."
        breadcrumbs={[{ label: "Exams", href: "/exam-controller" }, { label: "Notifications" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={EXAM_CELL_DATA.notifications} />
      </section>
    </SiteShell>
  );
}

