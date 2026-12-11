import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { ACADEMIC_CALENDARS_AUTONOMOUS } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Academic Calendar — Autonomous",
  description: "Autonomous semester schedules, instructional days and academic timelines for SJCET Palai.",
  path: "/academic-calendar-autonomous",
});

export default function AcademicCalendarAutonomousPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Academics · Autonomous"
        title="Academic Calendar"
        subtitle="Official autonomous semester schedules, instructional days, and academic timelines."
        breadcrumbs={[{ label: "Academics" }, { label: "Academic Calendar" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={ACADEMIC_CALENDARS_AUTONOMOUS} />
      </section>
    </SiteShell>
  );
}

