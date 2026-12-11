import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Student Counseling",
  description: "Confidential counselling and mentoring for SJCET Palai students, with licensed professionals and hospital support.",
  path: "/student-counseling",
});

export default function StudentCounselingPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Student Support"
        title="Student Counseling Centre"
        subtitle="Confidential psychological counseling, personal mentoring, and escalation care supported by licensed professionals and Mar Sleeva Medicity."
        breadcrumbs={[{ label: "Amenities" }, { label: "Student Counseling" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">
            Professional Counselors
          </h2>
          <ul className="space-y-2.5 text-[14.5px] text-black/75">
            <li>
              <strong>Dr. Lissy Thomas (Sr. Dr. Dona SCV):</strong> Clinical
              Psychologist (RCI Licensed) · 8157002878
            </li>
            <li>
              <strong>Adv. Jainamma Mathew:</strong> MSc. Psychology, CSTA, TCI
            </li>
            <li>
              <strong>On-Call Support (Mar Sleeva Medicity):</strong> +91 8606
              966 510
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">
            Faculty Coordinators
          </h2>
          <ul className="space-y-2 text-[14.5px] text-black/75">
            <li>Dr. Lijo Paul — 9846270462</li>
            <li>Dr. Manju George — 9048118298</li>
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}

