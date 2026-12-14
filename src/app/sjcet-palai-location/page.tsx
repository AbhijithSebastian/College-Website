import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { LOCATION_DATA } from "@/data/campus-amenities";
import { SITE_BRAND } from "@/data/navigation";

export const metadata = pageMetadata({
  title: "Location & Campus Layout",
  description: "How to reach SJCET Palai at Choondacherry, Kottayam, with the campus layout map.",
  path: "/sjcet-palai-location",
});

export default function LocationPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Visit SJCET Palai"
        title="Location & Campus Layout"
        subtitle={SITE_BRAND.helplines.address}
        breadcrumbs={[
          { label: "About", href: "/sjcet-overview" },
          { label: "Location & Layout" },
        ]}
      >
        <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/70 max-w-3xl">
          The campus is at Choondacherry P.O, near Palai, in Kottayam district.
          Use the map below for directions, and the layout plan to find a block
          once you are inside the gate.
        </p>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="rounded-3xl overflow-hidden border border-black/[0.08] bg-[#f5f5f7]">
          <iframe
            src={LOCATION_DATA.mapEmbedUrl}
            title="SJCET Palai Google Map"
            className="w-full h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div>
          <h2 className="text-[24px] font-semibold text-[#1d1d1f] mb-4">
            Campus Layout Map
          </h2>
          <div className="rounded-3xl overflow-hidden border border-black/[0.08] bg-[#f5f5f7] p-3">
            <img
              src={LOCATION_DATA.layoutImageUrl}
              alt="SJCET Palai Campus Layout Map"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

