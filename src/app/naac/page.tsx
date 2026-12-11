import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SingleDocButton } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = {
  description:
    "NAAC accreditation of SJCET Palai with Grade A: certificate, self-study report and criteria documents.",
  title: "NAAC Accreditation",
};

export default function NaacPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Quality Assurance"
        title="NAAC Accreditation — Grade 'A'"
        subtitle={QA_DATA.naac.summary}
        breadcrumbs={[{ label: "Quality Assurance", href: "/iqac" }, { label: "NAAC" }]}
      >
        <SingleDocButton
          title="View NAAC Accreditation Certificate (PDF)"
          url={QA_DATA.naac.certificateUrl}
        />
      </PageHeader>
    </SiteShell>
  );
}

