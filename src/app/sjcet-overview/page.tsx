import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { OVERVIEW_DATA } from "@/data/institutional";
import { VISION_MISSION } from "@/data/homepage";
import { ChevronRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "SJCET Overview",
  description: "About SJCET Palai: history since 2002, autonomous status, accreditation, campus and facilities.",
  path: "/sjcet-overview",
});

export default function OverviewPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="About Institution"
        title="SJCET Palai Overview"
        subtitle="Managed by the Diocesan Technical Education Trust, Palai — delivering value-based engineering, computing, and management education that WORKS."
        breadcrumbs={[{ label: "About" }, { label: "Overview" }]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        {/* Highlight Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OVERVIEW_DATA.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                {h.label}
              </p>
              <p className="mt-1.5 text-[16px] font-semibold text-[#1d1d1f]">
                {h.value}
              </p>
            </div>
          ))}
        </div>

        {/* Institutional Story & Campus Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-[28px] font-semibold text-[#1d1d1f] tracking-[-0.01em]">
              Heritage &amp; Academic Standing
            </h2>
            {OVERVIEW_DATA.narrative.map((para) => (
              <p
                key={para}
                className="text-[16px] leading-[1.6] text-black/75"
              >
                {para}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/leadership"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2 transition-colors"
              >
                Leadership Team <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/governing-body"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0066cc] text-[#0066cc] hover:bg-[#0066cc] hover:text-white text-[14px] font-medium px-5 py-2 transition-colors"
              >
                Governing Body <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {OVERVIEW_DATA.campusPhotos.map((src, idx) => (
              <div
                key={src}
                className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#f5f5f7]"
              >
                <img
                  src={src}
                  alt={`SJCET Palai Campus View ${idx + 1}`}
                  className="w-full h-52 object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="rounded-3xl bg-[#000000] text-[#f5f5f7] p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#2997ff] mb-2">
                Vision
              </p>
              <p className="text-[20px] font-medium leading-[1.45]">
                &ldquo;{VISION_MISSION.vision}&rdquo;
              </p>
            </div>
            <div className="md:col-span-7 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#2997ff] mb-2">
                Mission
              </p>
              {VISION_MISSION.mission.map((m, i) => (
                <div
                  key={m}
                  className="flex items-start gap-3 rounded-xl bg-[#1d1d1f] border border-white/10 p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2997ff]/20 text-[#2997ff] text-[12px] font-semibold">
                    {i + 1}
                  </span>
                  <p className="text-[14.5px] text-white/85 leading-relaxed">
                    {m}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* College Emblem */}
        <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.06] p-8 flex flex-col sm:flex-row items-center gap-8">
          <img
            src={OVERVIEW_DATA.emblemImage}
            alt="SJCET Palai Official Emblem"
            className="w-36 h-36 object-contain shrink-0 bg-white rounded-2xl p-3 border border-black/[0.06]"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
              Institutional Identity
            </p>
            <h3 className="text-[24px] font-semibold text-[#1d1d1f] mt-1">
              The College Emblem
            </h3>
            <p className="mt-2 text-[15px] text-black/75 leading-relaxed">
              {OVERVIEW_DATA.emblemMeaning}
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

