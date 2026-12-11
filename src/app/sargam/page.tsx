import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Sargam — Annual Cultural Fest",
  description: "Sargam, the annual cultural festival of SJCET Palai: dance, music, theatre, fashion and literary events.",
  path: "/sargam",
});

const SARGAM_INCHARGE = [
  { name: "Mr. Babu Sankar", email: "sankermouna@gmail.com", phone: "+91 9544397793" },
  { name: "Dr. Anu Pius", email: "anupius@sjcetpalai.ac.in", phone: "9037315694" },
  { name: "Mr. Jikku Thomas", email: "jikku.thomas@sjcetpalai.ac.in", phone: "+91 9446 305 535" },
  { name: "Ms. Shanooga Chandran", email: "shanoogachandran@sjcetpalai.ac.in", phone: "+91 9446985248" },
];

export default function SargamPage() {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow="Campus Life · Arts & Culture"
        title="Sargam — Annual Cultural Festival"
        subtitle="SJCET Palai's flagship celebration of dance, music, theatre, fashion, fine arts, and literary talent."
        breadcrumbs={[{ label: "Campus Life", href: "/campus-events" }, { label: "Sargam" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-8">
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 sm:p-8">
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Faculty Coordinators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SARGAM_INCHARGE.map((f) => (
              <div
                key={f.name}
                className="rounded-xl bg-white border border-black/[0.05] p-4"
              >
                <p className="text-[16px] font-semibold text-[#1d1d1f]">
                  {f.name}
                </p>
                <p className="text-[13px] text-[#0066cc] mt-1">{f.email}</p>
                <p className="text-[13px] text-black/65">{f.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

