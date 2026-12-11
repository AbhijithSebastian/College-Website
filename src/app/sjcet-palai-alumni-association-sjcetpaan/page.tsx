import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { ALUMNI_DATA } from "@/data/campus-amenities";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "SJCETPAAN — Alumni Association",
  description: "SJCETPAAN, the SJCET Palai alumni association: chapters, mentorship, invited talks and endowment scholarships.",
  path: "/sjcet-palai-alumni-association-sjcetpaan",
});

export default function AlumniPage() {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow={ALUMNI_DATA.regNo}
        title="SJCETPAAN — Alumni Association"
        subtitle="Connecting SJCET graduates across Trivandrum, Cochin, UAE, and global tech hubs through mentorship, invited talks, and endowment scholarships."
        breadcrumbs={[{ label: "Alumni" }, { label: "SJCETPAAN" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="https://alumni.sjcetpalai.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Alumni Mentorship Portal <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="https://alumni.sjcetpalai.ac.in/alumni/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-black text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Alumni Registration
          </a>
          <Link
            href="/sjcet-palai-alumni-association-committee"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-black text-[14px] font-medium px-5 py-2.5 transition-colors"
          >
            Executive Committee
          </Link>
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
              Office Bearers
            </h2>
            <div className="space-y-2.5">
              {ALUMNI_DATA.bearers.map((b) => (
                <div
                  key={b.role}
                  className="flex items-center justify-between text-[14px] border-b border-black/[0.06] pb-2 last:border-b-0"
                >
                  <span className="text-black/60">{b.role}</span>
                  <span className="font-semibold text-[#1d1d1f]">{b.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
              Active Chapters &amp; Scholarships
            </h2>
            <ul className="space-y-1.5 text-[14px] text-black/75 mb-4">
              {ALUMNI_DATA.chapters.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
            <p className="text-[13px] text-black/65">
              Instituted the <strong>Beloved Three Endowment &amp; Memorial Scholarships</strong>{" "}
              alongside industry MoUs, advisory boards, and student mentorship.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Distinguished Alumni &amp; Department Contributions (PDFs)
          </h2>
          <DocCardsGrid docs={ALUMNI_DATA.pdfs} />
        </div>
      </section>
    </SiteShell>
  );
}

