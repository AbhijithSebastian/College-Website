import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "Institutional Committees",
  description: "Statutory and campus committees at SJCET Palai for academic rigour, student safety and anti-ragging compliance.",
  path: "/sjcet-committee",
});

export default function CommitteesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Governance & Welfare"
        title="SJCET Institutional Committees"
        subtitle="Statutory and campus governance bodies ensuring academic rigor, student safety, anti-ragging compliance, and transparent administration."
        breadcrumbs={[
          { label: "Quality Assurance", href: "/iqac" },
          { label: "Committees" },
        ]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-4">
        {QA_DATA.committees.map((c) => (
          <div
            key={c.name}
            className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
          >
            <h2 className="text-[19px] font-semibold text-[#1d1d1f]">
              {c.name}
            </h2>
            <p className="mt-2 text-[14.5px] text-black/75 leading-relaxed">
              {c.summary}
            </p>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}

