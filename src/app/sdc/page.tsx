import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Software Development Center",
  description: "The SJCET Palai Software Development Center builds software for the college and for external clients. Started in 2016 as part of the Make in SJCET movement.",
  path: "/sdc",
});

const PROJECTS = [
  "Diocese Parish Management Software (Edayan)",
  "Diocese Accounts Management Software (Edayan Accounting)",
  "Diocese Sunday School Management Software",
  "SJCET Fleets — bus management software",
  "SJCET Admission Portal",
  "SJCET Grievance Portal",
  "Inventory Management Software",
  "Palai Social Welfare Society portal",
  "Payment gateway integration for SJCET web and Android",
  "Attendance punching software for M.Tech students",
  "Fund Management Software for Kozhuvanal Church",
  "Remedial Attendance Portal",
  "SJCET News Software",
  "Room Management Software",
  "Eparchy of Palai systems",
];

export default function SdcPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="In-house Technology Team"
        title="Software Development Center"
        subtitle="Started in 2016 as part of the Make in SJCET movement. The centre builds software for the college and gives technical assistance and development support to external clients."
        breadcrumbs={[
          { label: "Campus Life" },
          { label: "Software Development Center" },
        ]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <p className="text-[28px] font-semibold text-[#1d1d1f]">2016</p>
            <p className="text-[12.5px] text-black/65 mt-1">Year started</p>
          </div>
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <p className="text-[28px] font-semibold text-[#1d1d1f]">3</p>
            <p className="text-[12.5px] text-black/65 mt-1">
              Team: two developers and one project head
            </p>
          </div>
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <p className="text-[28px] font-semibold text-[#1d1d1f]">15+</p>
            <p className="text-[12.5px] text-black/65 mt-1">
              Software projects delivered
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Completed Projects
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROJECTS.map((p) => (
              <li
                key={p}
                className="rounded-xl bg-white border border-black/[0.08] px-4 py-3 text-[13.5px] text-black/75"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
            Contact
          </h2>
          <p className="text-[14.5px] text-black/75 leading-[1.7]">
            Software Development Center
            <br />
            St. Francis Block, 3rd Floor
            <br />
            St. Joseph&apos;s College of Engineering and Technology
            <br />
            Choondacherry, Palai
            <br />
            Phone: 04822 239809
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
