import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SingleDocButton } from "@/components/DocCardsGrid";
import { ADMISSIONS_DATA } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "B.Tech Admissions 2026",
  description: "B.Tech admission 2026 at SJCET Palai: nine NBA accredited programmes, eligibility, fees and how to apply.",
  path: "/b-tech-admission",
});

export default function BtechAdmissionPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Undergraduate Admissions"
        title="B.Tech Admissions 2026–27"
        subtitle="9 specialized engineering programmes with NBA accreditation and an autonomous curriculum."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "B.Tech" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="https://admission.sjcetpalai.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Apply Online
          </a>
          <SingleDocButton
            title="B.Tech Prospectus 2026 (PDF)"
            url="https://sjcetpalai.ac.in/wp-content/uploads/2026/05/Prospectus-B.Tech-2026.pdf"
          />
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div>
          <h2 className="text-[24px] font-semibold text-[#1d1d1f] mb-4">
            B.Tech Branches &amp; Intake
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ADMISSIONS_DATA.btechIntake.map((b) => (
              <Link
                key={b.name}
                href={b.slug}
                className="rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] border border-black/[0.06] p-5 transition-colors"
              >
                <p className="text-[12px] font-semibold text-[#0066cc]">
                  {b.seats} Seats {b.nba ? "· NBA Accredited" : ""}
                </p>
                <p className="text-[16px] font-semibold text-[#1d1d1f] mt-1">
                  {b.name}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
            <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-4">
              B.Tech Fee Structure
            </h2>
            <div className="divide-y divide-black/[0.06]">
              {ADMISSIONS_DATA.btechFees.map((f) => (
                <div
                  key={f.item}
                  className="py-2.5 flex items-center justify-between text-[14px]"
                >
                  <span className="text-black/75">{f.item}</span>
                  <span className="font-semibold text-[#1d1d1f]">{f.amount}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-black/55">
              Application form fee: ₹500. Tuition &amp; university fees subject to
              Govt./APJAKTU norms.
            </p>
          </div>

          <div
            id="Scholarships"
            className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-3"
          >
            <h2 className="text-[20px] font-semibold text-[#1d1d1f]">
              Institutional Merit Scholarship 2026
            </h2>
            {ADMISSIONS_DATA.btechScholarships.map((s) => (
              <div
                key={s.streams}
                className="rounded-xl bg-white border border-black/[0.05] p-4"
              >
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  {s.streams}
                </p>
                <ul className="mt-1.5 space-y-1 text-[13px] text-[#1d1d1f]">
                  {s.tiers.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

