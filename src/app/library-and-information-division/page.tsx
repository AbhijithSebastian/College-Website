import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { LIBRARY_DATA } from "@/data/campus-amenities";
import { ArrowUpRight, BookOpen } from "lucide-react";

export const metadata = pageMetadata({
  title: "Library & Information Division",
  description: "Central library at SJCET Palai: 65,000+ volumes, KOHA OPAC, DELNET, NDLI, NPTEL and a 250-seat reading room.",
  path: "/library-and-information-division",
});

export default function LibraryPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Amenities & Knowledge Hub"
        title="Library & Information Division"
        subtitle="Automated via KOHA ILMS with Web OPAC, 65,136 print & digital volumes, DELNET, NDLI, NPTEL, and 250-seat reading room."
        breadcrumbs={[{ label: "Amenities" }, { label: "Central Library" }]}
      >
        <a
          href="https://opac.sjcetpalai.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
        >
          <BookOpen className="h-4 w-4" />
          Search Library OPAC
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {LIBRARY_DATA.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-5"
            >
              <p className="text-[28px] font-semibold text-[#1d1d1f]">
                {s.value}
              </p>
              <p className="text-[12.5px] text-black/65 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
              Working Hours
            </h2>
            <ul className="space-y-2 text-[14.5px] text-black/75">
              {LIBRARY_DATA.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <h3 className="text-[16px] font-semibold text-[#1d1d1f] mt-6 mb-2">
              Rules &amp; Membership
            </h3>
            <ul className="space-y-2 text-[13.5px] text-black/70 list-disc pl-5">
              {LIBRARY_DATA.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
              E-Resources &amp; Digital Portals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LIBRARY_DATA.eResources.map((er) => (
                <a
                  key={er.label}
                  href={er.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white border border-black/[0.06] p-3 text-[13px] font-medium text-[#0066cc] hover:shadow-xs flex items-center justify-between gap-2"
                >
                  <span>{er.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Library Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {LIBRARY_DATA.staff.map((st) => (
              <div
                key={st.name}
                className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  {st.role}
                </p>
                <p className="text-[15px] font-semibold text-[#1d1d1f] mt-0.5">
                  {st.name}
                </p>
                <p className="text-[12.5px] text-black/65 mt-1">{st.contact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

