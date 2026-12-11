import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "NBA Accreditation",
  description: "NBA accreditation certificates for the B.Tech programmes in CE, CSE, ECE, EEE and ME, and for MCA at SJCET Palai.",
  path: "/nba-2",
});

export default function NbaPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Quality Assurance"
        title="National Board of Accreditation (NBA)"
        subtitle="Accreditation certificates across SJCET Palai's B.Tech (CE, CSE, ECE, EEE, ME) and MCA programmes."
        breadcrumbs={[{ label: "Quality Assurance", href: "/iqac" }, { label: "NBA" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={QA_DATA.nba} />
      </section>
    </SiteShell>
  );
}

