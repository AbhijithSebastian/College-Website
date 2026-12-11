import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SingleDocButton } from "@/components/DocCardsGrid";
import { ADMISSIONS_DATA } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "MCA Admissions 2026–2027",
  description: "MCA admission at SJCET Palai: two-year NBA accredited MCA and five-year Integrated MCA, with eligibility and fees.",
  path: "/mca-admission",
});

export default function McaAdmissionPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="NBA Accredited Postgraduate Computing"
        title="MCA Admissions 2026–2027"
        subtitle="2-Year MCA (60 seats, NBA accredited) and 5-Year Integrated MCA. Helpline: Dr. Rahul Shajan (+91 7034767699)."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "MCA" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <SingleDocButton
            title="MCA Prospectus 2026–2027 (PDF)"
            url="https://sjcetpalai.ac.in/wp-content/uploads/2024/04/MCA-PROSPECTUS-2026-20272.pdf_compressed.pdf"
          />
          <SingleDocButton
            title="MCA Admission Flyer (PDF)"
            url="https://sjcetpalai.ac.in/wp-content/uploads/2026/02/MCA-Admission-Mobile-Device-Flyer.pdf"
          />
        </div>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
          <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-4">
            MCA Fee Structure
          </h2>
          <div className="divide-y divide-black/[0.06]">
            {ADMISSIONS_DATA.mcaFees.map((f) => (
              <div
                key={f.stage}
                className="py-3 flex items-center justify-between text-[15px]"
              >
                <span className="text-black/75">{f.stage}</span>
                <span className="font-semibold text-[#1d1d1f]">{f.amount}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-black/55">
            Application form fee: ₹500. Includes Tuition, Special Fees, Value
            Added courses, and Industry Connect.
          </p>
        </div>

        <div
          id="Scholarships"
          className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-4"
        >
          <h2 className="text-[20px] font-semibold text-[#1d1d1f]">
            MCA Scholarships
          </h2>
          <div className="rounded-xl bg-white p-4 border border-black/[0.05] text-[14px] text-black/80">
            <strong>Merit Scholarship:</strong> Approved MCA Entrance rank
            better than 250 receives 50% semester tuition fee waiver (retained
            with &gt;90% attendance &amp; SGPA/CGPA ≥ 7.0).
          </div>
          <div className="rounded-xl bg-white p-4 border border-black/[0.05] text-[14px] text-black/80">
            <strong>Diocesan Scholarship:</strong> Palai Diocese parish members
            eligible for ₹5,000 per year.
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

