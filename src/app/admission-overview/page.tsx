import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { ADMISSIONS_DATA } from "@/data/institutional";
import { CheckCircle2, ChevronRight, Phone } from "lucide-react";

export const metadata = pageMetadata({
  title: "Admission Overview",
  description: "B.Tech, M.Tech, MBA, MCA and Ph.D. admission routes at SJCET Palai, with seat intake, fees and scholarships.",
  path: "/admission-overview",
});

export default function AdmissionOverviewPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Admissions 2026–27"
        title="Admission Overview"
        subtitle="Explore UG, PG, Lateral Entry, Working Professionals, Integrated MCA, and Ph.D. programmes at SJCET Palai."
        breadcrumbs={[
          { label: "Admissions" },
          { label: "Overview" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="https://admission.sjcetpalai.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Apply Online Now
          </a>
          <Link
            href="/sjcet-palai-scholarships"
            className="rounded-full border border-[#0066cc] text-[#0066cc] hover:bg-[#0066cc] hover:text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Scholarships &amp; Fees
          </Link>
          <Link
            href="/brochures"
            className="rounded-full border border-black/15 bg-white text-[#1d1d1f] hover:bg-black/[0.04] text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Prospectus &amp; Brochures
          </Link>
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-14">
        {/* Quick Facts */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ADMISSIONS_DATA.quickFacts.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-5"
            >
              <p className="text-[28px] font-semibold text-[#1d1d1f]">
                {f.value}
              </p>
              <p className="text-[12.5px] text-black/65 mt-1">{f.label}</p>
            </div>
          ))}
        </div>

        {/* B.Tech Intake */}
        <div>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc]">
                Undergraduate
              </p>
              <h2 className="text-[28px] font-semibold text-[#1d1d1f]">
                B.Tech Programmes &amp; Seat Intake
              </h2>
            </div>
            <Link
              href="/b-tech-admission"
              className="text-[13px] font-medium text-[#0066cc] hover:underline"
            >
              B.Tech Fees &amp; Eligibility ›
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ADMISSIONS_DATA.btechIntake.map((prog) => (
              <Link
                key={prog.name}
                href={prog.slug}
                className="rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] border border-black/[0.05] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold text-[#0066cc]">
                      {prog.seats} Seats
                    </span>
                    {prog.nba && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#1d1d1f] border border-black/[0.06]">
                        NBA Accredited
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-[17px] font-semibold text-[#1d1d1f] leading-snug">
                    {prog.name}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#0066cc]">
                  Department details <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* PG & Doctoral Intake */}
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc]">
            Postgraduate &amp; Doctoral
          </p>
          <h2 className="text-[28px] font-semibold text-[#1d1d1f] mb-5">
            M.Tech, MBA, MCA &amp; Ph.D.
          </h2>
          <div className="divide-y divide-black/[0.08] border border-black/[0.08] rounded-2xl bg-white overflow-hidden">
            {ADMISSIONS_DATA.pgIntake.map((pg) => (
              <Link
                key={pg.name}
                href={pg.slug}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#f5f5f7] transition-colors"
              >
                <span className="text-[15px] font-semibold text-[#1d1d1f]">
                  {pg.name}
                </span>
                <span className="text-[13px] font-medium text-[#0066cc] shrink-0">
                  {pg.seats} Seats ›
                </span>
              </Link>
            ))}
            <Link
              href="/phdprogramme"
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#f5f5f7] transition-colors"
            >
              <span className="text-[15px] font-semibold text-[#1d1d1f]">
                Ph.D. Research Centres (AI&amp;DS, CE, CSE, ECE, EEE, ME, MCA, MBA)
              </span>
              <span className="text-[13px] font-medium text-[#0066cc] shrink-0">
                Research Details ›
              </span>
            </Link>
          </div>
        </div>

        {/* Why SJCET */}
        <div className="rounded-3xl bg-[#000000] text-[#f5f5f7] p-8 sm:p-10">
          <h2 className="text-[26px] font-semibold mb-5">
            Why St. Joseph&apos;s College, Palai?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ADMISSIONS_DATA.whySjcet.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-xl bg-[#1d1d1f] border border-white/10 p-4"
              >
                <CheckCircle2 className="h-4 w-4 text-[#2997ff] shrink-0 mt-0.5" />
                <p className="text-[14px] text-white/85">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Admission Contacts */}
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
              B.Tech &amp; M.Tech
            </p>
            <p className="text-[15px] font-semibold text-[#1d1d1f] mt-1">
              Admission Officer
            </p>
            <p className="text-[13px] text-black/70 mt-1 inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" /> +91 8078 925 111
            </p>
            <p className="text-[12px] text-black/60">admission@sjcetpalai.ac.in</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
              NRI Admissions
            </p>
            <p className="text-[15px] font-semibold text-[#1d1d1f] mt-1">
              NRI Cell
            </p>
            <p className="text-[13px] text-black/70 mt-1">+91 8078 925 222</p>
            <p className="text-[12px] text-black/60">04822 239 700</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
              MBA Admissions
            </p>
            <p className="text-[15px] font-semibold text-[#1d1d1f] mt-1">
              Dr. Pious Thomas
            </p>
            <p className="text-[13px] text-black/70 mt-1">+91 7034737399</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
              MCA Admissions
            </p>
            <p className="text-[15px] font-semibold text-[#1d1d1f] mt-1">
              Dr. Rahul Shajan
            </p>
            <p className="text-[13px] text-black/70 mt-1">+91 7034767699</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

