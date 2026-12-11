import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { ADMISSIONS_DATA } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "M.Tech Admissions",
  description: "M.Tech admission at SJCET Palai: structural, VLSI, computer science and manufacturing specialisations, fees and stipend.",
  path: "/m-tech-admission",
});

export default function MtechAdmissionPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Postgraduate Engineering"
        title="M.Tech Admissions"
        subtitle="Specializations in Structural Engineering & Construction Management, VLSI & Embedded Systems, CSE, and Advanced Manufacturing & Production Management."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "M.Tech" },
        ]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-4">
            M.Tech Fee Structure
          </h2>
          <div className="divide-y divide-black/[0.06]">
            {ADMISSIONS_DATA.mtechFees.map((f) => (
              <div
                key={f.item}
                className="py-2.5 flex items-center justify-between text-[14px]"
              >
                <span className="text-black/75">{f.item}</span>
                <span className="font-semibold text-[#1d1d1f]">{f.amount}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          id="Scholarships"
          className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-4"
        >
          <h2 className="text-[20px] font-semibold text-[#1d1d1f]">
            GATE &amp; Alumni Scholarships
          </h2>
          <div className="rounded-xl bg-white p-4 border border-black/[0.05] text-[14px] text-black/80">
            Valid GATE score holders receive monthly stipend and annual
            contingency grant as per AICTE guidelines.
          </div>
          <div className="rounded-xl bg-white p-4 border border-black/[0.05] text-[14px] text-black/80">
            SJCET Alumni admitted to M.Tech programmes are eligible for ₹3,000
            per semester Alumni Scholarship.
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

