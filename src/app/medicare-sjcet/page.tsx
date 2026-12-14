import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Medicare",
  description: "Medical care on the SJCET Palai campus: permanent nursing staff, weekly doctor visits and a tie-up with Mar Sleeva Medicity.",
  path: "/medicare-sjcet",
});

export default function MedicarePage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Amenities · Health & Wellness"
        title="Campus Medicare"
        subtitle="On-campus medical care with permanent nursing staff, weekly doctor visits, and formal MoU with Mar Sleeva Medicity, Palai."
        breadcrumbs={[{ label: "Amenities" }, { label: "Medicare" }]}
      >
        <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/70 max-w-3xl">
          The campus health centre is staffed during college hours, and a doctor
          from Mar Sleeva Medicity, Palai visits every week. For anything beyond
          first aid, students use the hospital tie-up for priority consultation,
          emergency care and ambulance support.
        </p>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">
            Medical Team
          </h2>
          <ul className="space-y-2.5 text-[14.5px] text-black/75">
            <li>
              <strong>Medical Officer:</strong> Dr. Roshan Rose Mathew MBBS
              (Internal Medicine, Mar Sleeva Medicity, Palai)
            </li>
            <li>
              <strong>Staff Nurse:</strong> Ms. Pilsa Philip (General Nursing)
            </li>
            <li>
              <strong>Faculty In-Charge:</strong> Prof. Bino Thomas
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">
            Services &amp; Hospital Tie-Up
          </h2>
          <p className="text-[14.5px] text-black/75 leading-relaxed">
            First aid services, wound dressing, nebulization, steam inhalation,
            BP &amp; blood sugar monitoring, and fever diagnosis. Under our MoU
            with <strong>Mar Sleeva Medicity, Palai</strong>, students receive
            priority consultation, emergency care, and ambulance support.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

