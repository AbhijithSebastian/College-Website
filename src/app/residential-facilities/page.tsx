import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { RESIDENTIAL_DATA } from "@/data/campus-amenities";

export const metadata = pageMetadata({
  title: "Residential Facilities (Hostels)",
  description: "Four SJCET Palai hostels for over 1,400 students: central kitchen, Wi-Fi, power backup, study halls and gyms.",
  path: "/residential-facilities",
});

export default function ResidentialFacilitiesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Amenities · Campus Living"
        title="Residential Facilities"
        subtitle="Four on-campus hostels housing over 1,400 students with mechanized central kitchen, Wi-Fi, 24×7 power backup, study halls, and fitness centers."
        breadcrumbs={[{ label: "Amenities" }, { label: "Residential Facilities" }]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RESIDENTIAL_DATA.hostels.map((h) => (
            <div
              key={h.name}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
            >
              <p className="text-[12px] font-semibold text-[#0066cc]">{h.built}</p>
              <h2 className="text-[20px] font-semibold text-[#1d1d1f] mt-1">
                {h.name}
              </h2>
              <p className="text-[13px] text-black/70 mt-2">{h.capacity}</p>
              <p className="text-[13px] text-black/75 mt-3">{h.wardens}</p>
              <p className="text-[13px] font-medium text-[#0066cc] mt-2">
                Hostel Office: {h.phone}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Hostel Fee Structure (2026–2027)
          </h2>
          <div className="divide-y divide-black/[0.06]">
            {RESIDENTIAL_DATA.fee2026_27.map((f) => (
              <div
                key={f.item}
                className="py-3 flex items-center justify-between text-[14.5px]"
              >
                <span className="text-black/75">{f.item}</span>
                <span className="font-semibold text-[#1d1d1f]">{f.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

