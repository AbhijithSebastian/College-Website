import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { BUS_ROUTES } from "@/data/campus-amenities";
import { Bus, Phone } from "lucide-react";

export const metadata = pageMetadata({
  title: "Transportation Facilities",
  description: "27 SJCET Palai buses on routes across Kottayam, Idukki, Ernakulam and Pathanamthitta, with the faculty contact.",
  path: "/transportation-facility",
});

export default function TransportationPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Amenities · Transit"
        title="Transportation Facilities"
        subtitle="27 college buses operating across Kottayam, Idukki, Ernakulam, and Pathanamthitta districts. Faculty In-Charge: Dr. Jyothis Thomas (9447205778)."
        breadcrumbs={[{ label: "Amenities" }, { label: "Transportation" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BUS_ROUTES.map((r) => (
            <div
              key={r.no}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[12px] font-semibold text-[#1d1d1f] border border-black/[0.06]">
                  {r.no}
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#1d1d1f] truncate">
                    {r.route}
                  </p>
                  <p className="text-[12px] text-[#0066cc] inline-flex items-center gap-1 mt-0.5">
                    <Phone className="h-3 w-3" /> {r.phone}
                  </p>
                </div>
              </div>
              <Bus className="h-4 w-4 text-black/30 shrink-0" />
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

