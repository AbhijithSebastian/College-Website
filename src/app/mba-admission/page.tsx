import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SingleDocButton } from "@/components/DocCardsGrid";
import { ADMISSIONS_DATA } from "@/data/institutional";

export const metadata = pageMetadata({
  title: "MBA Admissions 2026–2028",
  description: "MBA admission 2026-2028 at SJCET Palai: 60 seats, four specialisations, eligibility, fees and helpline.",
  path: "/mba-admission",
});

export default function MbaAdmissionPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="St. Joseph's Business School"
        title="MBA Admissions (2026–2028)"
        subtitle="60-seat autonomous MBA programme with specializations across Finance, HR, Marketing, and Operations. Helpline: Dr. Pious Thomas (+91 7034737399)."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "MBA" },
        ]}
      >
        <SingleDocButton
          title="MBA Prospectus 2025 (PDF)"
          url="https://sjcetpalai.ac.in/wp-content/uploads/2025/05/MBA-Prospectus-2025-compressed.pdf"
        />
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <div className="rounded-2xl border border-black/[0.08] bg-white p-6 max-w-2xl">
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            MBA Fee Structure (2026–2028)
          </h2>
          <div className="divide-y divide-black/[0.06]">
            {ADMISSIONS_DATA.mbaFees.map((f) => (
              <div
                key={f.stage}
                className="py-3 flex items-center justify-between text-[15px]"
              >
                <span className="text-black/75">{f.stage}</span>
                <span className="font-semibold text-[#1d1d1f]">{f.amount}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-black/60">
            Includes University &amp; Exam fees (Application fee ₹700). Bus
            and hostel fees billed separately as applicable.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

