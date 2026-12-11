import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "KIRF — Kerala Institutional Ranking Framework",
  description: "Kerala Institutional Ranking Framework submissions and assessment data from SJCET Palai.",
  path: "/kirf",
});

export default function KirfPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="State Rankings"
        title="Kerala Institutional Ranking Framework (KIRF)"
        subtitle="Government of Kerala KIRF submissions and assessment disclosures."
        breadcrumbs={[{ label: "Quality Assurance", href: "/iqac" }, { label: "KIRF" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <DocCardsGrid docs={QA_DATA.kirf} />
      </section>
    </SiteShell>
  );
}

