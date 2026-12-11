import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { ADMISSIONS_DATA } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "Scholarships & Fee Structure",
  description: "Merit, KEAM rank, GATE, Diocesan and government scholarships at SJCET Palai, with the fee structure for each programme.",
  path: "/sjcet-palai-scholarships",
});

export default function ScholarshipsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Financial Aid & Merit Awards"
        title="Scholarships & Fee Structure"
        subtitle="Merit, KEAM rank-based, GATE, Diocesan, and government scholarships across UG and PG programmes."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "Scholarships" },
        ]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        {/* B.Tech Institutional Merit Scholarships */}
        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            B.Tech Institutional Merit Scholarship 2026
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ADMISSIONS_DATA.btechScholarships.map((grp) => (
              <div
                key={grp.streams}
                className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
              >
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  Streams: {grp.streams}
                </p>
                <ul className="mt-3 space-y-2">
                  {grp.tiers.map((tier) => (
                    <li
                      key={tier}
                      className="rounded-xl bg-white border border-black/[0.05] px-4 py-2.5 text-[14px] text-[#1d1d1f] font-medium"
                    >
                      {tier}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13.5px] text-black/65">
            Additional Support: Palai Diocese parish members (not availing other
            scholarships) and ME/EEE/CE students with valid KEAM-2026 rank are
            eligible for ₹5,000 per semester Diocesan / Branch support. State
            &amp; Central Government scholarships also apply.
          </p>
        </div>

        {/* Fee Tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                B.Tech Fee Structure
              </h3>
              <Link
                href="/b-tech-admission"
                className="text-[12px] text-[#0066cc] hover:underline"
              >
                Full Details ›
              </Link>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {ADMISSIONS_DATA.btechFees.map((f) => (
                <div
                  key={f.item}
                  className="py-2.5 flex items-center justify-between gap-2 text-[14px]"
                >
                  <span className="text-black/75">{f.item}</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {f.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                M.Tech Fees &amp; Stipend
              </h3>
              <Link
                href="/m-tech-admission"
                className="text-[12px] text-[#0066cc] hover:underline"
              >
                Full Details ›
              </Link>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {ADMISSIONS_DATA.mtechFees.map((f) => (
                <div
                  key={f.item}
                  className="py-2.5 flex items-center justify-between gap-2 text-[14px]"
                >
                  <span className="text-black/75">{f.item}</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {f.amount}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-black/65">
              Valid GATE score holders receive AICTE monthly stipend &amp;
              contingency; SJCET Alumni receive ₹3,000/semester scholarship.
            </p>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                MBA Fees (2026–2028)
              </h3>
              <Link
                href="/mba-admission"
                className="text-[12px] text-[#0066cc] hover:underline"
              >
                Full Details ›
              </Link>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {ADMISSIONS_DATA.mbaFees.map((f) => (
                <div
                  key={f.stage}
                  className="py-2.5 flex items-center justify-between gap-2 text-[14px]"
                >
                  <span className="text-black/75">{f.stage}</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {f.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                MCA Fees &amp; Merit Aid
              </h3>
              <Link
                href="/mca-admission"
                className="text-[12px] text-[#0066cc] hover:underline"
              >
                Full Details ›
              </Link>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {ADMISSIONS_DATA.mcaFees.map((f) => (
                <div
                  key={f.stage}
                  className="py-2.5 flex items-center justify-between gap-2 text-[14px]"
                >
                  <span className="text-black/75">{f.stage}</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {f.amount}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-black/65">
              MCA Entrance Rank &lt;250 qualifies for 50% semester tuition fee
              waiver; Palai Diocese parish scholarship ₹5,000/year.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

