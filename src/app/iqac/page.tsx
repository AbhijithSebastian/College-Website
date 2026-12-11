import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";
import { ChevronRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "IQAC — Internal Quality Assurance Cell",
  description: "Internal Quality Assurance Cell at SJCET Palai: quality initiatives, AQAR reports and meeting records.",
  path: "/iqac",
});

export default function IqacPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Quality Assurance"
        title="Internal Quality Assurance Cell (IQAC)"
        subtitle={QA_DATA.iqac.overview}
        breadcrumbs={[{ label: "Quality Assurance" }, { label: "IQAC" }]}
      >
        <p className="text-[14px] font-medium text-[#1d1d1f]">
          {QA_DATA.iqac.coordinator}
        </p>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {QA_DATA.iqac.highlights.map((h) => (
            <div
              key={h}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 text-[15px] text-[#1d1d1f] leading-relaxed"
            >
              {h}
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Official Orders &amp; Audit Reports
          </h2>
          <DocCardsGrid docs={QA_DATA.iqac.pdfs} />
        </div>

        <div className="flex flex-wrap gap-3">
          {QA_DATA.iqac.subpages.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-[13.5px] font-medium px-5 py-2.5 transition-colors"
            >
              {s.label} <ChevronRight className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

