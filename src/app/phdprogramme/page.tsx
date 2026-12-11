import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Ph.D. Programme",
  description: "Ph.D. research programmes at SJCET Palai under APJ Abdul Kalam Technological University: categories of admission, eligibility and approved guides.",
  path: "/phdprogramme",
});

const CATEGORIES = [
  {
    title: "Full-time scholars",
    detail:
      "Full-time scholars of the University, with or without a fellowship.",
  },
  {
    title: "Part-time (faculty)",
    detail:
      "Faculty members of University Departments or affiliated colleges who pursue research while working.",
  },
  {
    title: "External part-time",
    detail:
      "Scholars who work in research organisations or R&D centres recognised by KTU for external registration.",
  },
];

const GUIDE_DEPARTMENTS = [
  { label: "Mechanical Engineering", href: "/mehome" },
  { label: "Electronics & Communication Engineering", href: "/ecehome" },
  { label: "Computer Science & Engineering", href: "/csehome" },
  { label: "Artificial Intelligence & Data Science", href: "/adhome" },
  { label: "Computer Applications (MCA)", href: "/mcahome" },
];

export default function PhdProgrammePage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Doctoral Research"
        title="Ph.D. Programme"
        subtitle="Research leading to the Doctor of Philosophy degree, offered through APJ Abdul Kalam Technological University (KTU) in engineering, technology and allied disciplines."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "Ph.D. Programme" },
        ]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Categories of Admission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CATEGORIES.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
              >
                <p className="text-[15px] font-semibold text-[#1d1d1f]">
                  {c.title}
                </p>
                <p className="mt-2 text-[13.5px] text-black/70 leading-[1.5]">
                  {c.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Eligibility for Admission
          </h2>
          <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-3 text-[14.5px] text-black/75 leading-[1.6]">
            <p>
              Candidates with a Master&apos;s degree in Engineering, Technology
              or Architecture, or a Master&apos;s degree by research in
              Engineering or Technology, need a minimum CGPA of 6.5. The
              Master&apos;s admission must have been based on a valid GATE
              score.
            </p>
            <p>
              SC/ST candidates and differently abled persons need a minimum CGPA
              of 5.5 at Master&apos;s level. Other conditions remain the same.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Exemption from GATE / NET / CAT
          </h2>
          <ul className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-3 text-[14px] text-black/75 list-disc pl-9">
            <li>
              Candidates with a Master&apos;s degree in Engineering, Technology
              or Architecture and three years of teaching experience in an AICTE
              approved college or an NBA accredited department.
            </li>
            <li>
              Candidates with the same qualifications and at least three years
              of experience in a reputed industry, as assessed by the University.
            </li>
            <li>
              Candidates who hold a fellowship or scholarship from a Government
              agency.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Approved Guides
          </h2>
          <p className="text-[14.5px] text-black/70 mb-4">
            Research supervision is available in these departments. Open a
            department page for its faculty list.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GUIDE_DEPARTMENTS.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="rounded-xl bg-white border border-black/[0.08] px-4 py-3 text-[14px] font-medium text-[#0066cc] hover:shadow-xs flex items-center justify-between gap-2"
              >
                <span>{d.label}</span>
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-2">
            Admission Enquiries
          </h2>
          <p className="text-[14px] text-black/70">
            Write to{" "}
            <a
              href="mailto:info@sjcetpalai.ac.in"
              className="text-[#0066cc] hover:underline"
            >
              info@sjcetpalai.ac.in
            </a>{" "}
            or call the admission helpline on +91 8078 925 111.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
