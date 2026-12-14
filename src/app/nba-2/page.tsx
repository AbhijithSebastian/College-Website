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
      >
        <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/70 max-w-3xl">
          NBA accreditation covers six SJCET Palai programmes — B.Tech in Civil,
          Computer Science, Electronics and Communication, Electrical and
          Electronics, and Mechanical Engineering, plus MCA. Start with the
          certificate for your programme; the audit and self-assessment reports
          follow below.
        </p>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={QA_DATA.nba} />
      </section>
    </SiteShell>
  );
}

