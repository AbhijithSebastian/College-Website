import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { LEADERSHIP_PROFILES } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "Leadership",
  description: "Principal, Vice-Principal, Bursar and other leaders of SJCET Palai, with their profiles.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Administration & Stewardship"
        title="Leadership"
        subtitle="Guiding St. Joseph's College of Engineering and Technology, Palai with academic rigor, ethical formation, and institutional vision."
        breadcrumbs={[{ label: "About", href: "/sjcet-overview" }, { label: "Leadership" }]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP_PROFILES.map((person) => (
            <article
              key={person.name}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] overflow-hidden flex flex-col"
            >
              <div className="h-64 bg-black/[0.04] overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  {person.role}
                </p>
                <h2 className="text-[22px] font-semibold text-[#1d1d1f] mt-1">
                  {person.name}
                </h2>
                <p className="mt-3 text-[14px] text-black/75 leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

