import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "TEDxSJCETPalai",
  description: "TEDxSJCETPalai, the independently organised TEDx event at St. Joseph's College of Engineering and Technology, Palai.",
  path: "/tedxsjcetpalai",
});

const EDITIONS = [
  {
    year: "2025",
    theme: "Excellence Beyond Notice (Feb 8, 2025)",
    speakers:
      "Opening address by Rev. Fr. Mathew Koramkuzha; rulebook by Mr. Jithin Jaison; speakers Mr. Sabarinath G. Pillai, Mr. Advin Roy Netto, Mr. Vishnu Narayanan B., Ms. Amina Nijam, Ms. Anna Susan Roy.",
  },
  {
    year: "2022",
    theme: "Discover Rediscover",
    speakers:
      "Krishna Teja Mylavarapu IAS, Govind Padmasoorya, Aswathy Sreekanth, Bipin Chandran, Dr. Kannan R., Shruthi T., Sibi K. Thomas.",
  },
  {
    year: "2018",
    theme: "Ellipsis",
    speakers:
      "Anita Peter, Dinesh Chandwani, Joseph Annamkutty Jose (RJ Jo), Dr. Lalithambika V. R., Narendra Nayak, Saji Thomas, Sana Khader, Zara Sheikha.",
  },
];

export default function TedxPage() {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow="Ideas Worth Spreading"
        title="TEDxSJCETPalai"
        subtitle="Independently organized TEDx event at St. Joseph's College of Engineering & Technology, Palai."
        breadcrumbs={[{ label: "Campus Life", href: "/campus-events" }, { label: "TEDxSJCETPalai" }]}
      >
        <a
          href="https://tedx.sjcetpalai.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#e62b1e] hover:bg-[#c82317] text-white text-[13.5px] font-medium px-5 py-2 transition-colors"
        >
          Visit TEDxSJCETPalai Site <ArrowUpRight className="h-4 w-4" />
        </a>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-4">
        {EDITIONS.map((ed) => (
          <div
            key={ed.year}
            className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
          >
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc]">
              Edition {ed.year}
            </p>
            <h2 className="text-[22px] font-semibold text-[#1d1d1f] mt-1">
              {ed.theme}
            </h2>
            <p className="mt-2 text-[14.5px] text-black/75 leading-relaxed">
              {ed.speakers}
            </p>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}

