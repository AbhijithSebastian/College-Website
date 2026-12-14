import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { QA_DATA } from "@/data/academics-exams";

export const metadata = pageMetadata({
  title: "ISO Certifications",
  description: "ISO certification at SJCET Palai: quality and environmental management systems, with audit and renewal reports.",
  path: "/iso",
});

export default function IsoPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Quality & Environmental Management"
        title="ISO 9001:2015 & ISO 14001:2015"
        subtitle="Certified Quality Management System (QMS) and Environmental Management System (EMS) with annual surveillance and renewal audits."
        breadcrumbs={[{ label: "Quality Assurance", href: "/iqac" }, { label: "ISO" }]}
      >
        <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/70 max-w-3xl">
          SJCET Palai holds two ISO certifications: ISO 9001:2015 for quality
          management and ISO 14001:2015 for environmental management. The
          certificates and the surveillance audit reports for both systems are
          below.
        </p>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[16px] font-semibold text-[#1d1d1f] mb-2">
              ISO 9001:2015 (QMS) Representatives
            </h2>
            <ul className="space-y-1.5 text-[14px] text-black/75">
              {QA_DATA.iso.qmsMembers.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[16px] font-semibold text-[#1d1d1f] mb-2">
              ISO 14001:2015 (EMS) Representatives
            </h2>
            <ul className="space-y-1.5 text-[14px] text-black/75">
              {QA_DATA.iso.emsMembers.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            ISO Certificates
          </h2>
          <DocCardsGrid docs={QA_DATA.iso.certificates} />
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Surveillance &amp; Renewal Audit Reports
          </h2>
          <DocCardsGrid docs={QA_DATA.iso.reports} />
        </div>
      </section>
    </SiteShell>
  );
}

