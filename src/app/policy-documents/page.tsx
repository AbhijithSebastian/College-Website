import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Policy Documents",
  description: "Core institutional policies, staff guidelines and the strategic plan of SJCET Palai, as PDF downloads.",
  path: "/policy-documents",
});

export default function PolicyDocumentsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Governance"
        title="Policy Documents & Strategic Plan"
        subtitle="Core institutional policies, staff guidelines, and strategic roadmap documents."
        breadcrumbs={[
          { label: "Quality Assurance", href: "/iqac" },
          { label: "Policy Documents" },
        ]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={QA_DATA.policies} />
      </section>
    </SiteShell>
  );
}

