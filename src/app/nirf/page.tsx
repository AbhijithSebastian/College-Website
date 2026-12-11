import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "NIRF Rankings & Data",
  description: "NIRF Overall and Engineering data submissions from SJCET Palai, with year-wise reports.",
  path: "/nirf",
});

export default function NirfPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Rankings"
        title="National Institutional Ranking Framework (NIRF)"
        subtitle="Annual NIRF Overall and Engineering data submissions across Teaching, Learning & Resources, Research, Graduation Outcomes, Outreach, and Perception."
        breadcrumbs={[{ label: "Quality Assurance", href: "/iqac" }, { label: "NIRF" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={QA_DATA.nirf} />
      </section>
    </SiteShell>
  );
}

