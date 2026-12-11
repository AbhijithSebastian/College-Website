import React from "react";
import Link from "next/link";
import { SiteShell } from "./SiteShell";
import { PageHeader } from "./PageHeader";
import { DocCardsGrid } from "./DocCardsGrid";
import { DepartmentDetail } from "@/data/departments";
import {
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Mail,
  Phone,
  Users,
  CheckCircle2,
} from "lucide-react";

export function DepartmentView({ dept }: { dept: DepartmentDetail }) {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow={`Department · ${dept.code}${
          dept.nbaAccredited ? " · NBA Accredited" : ""
        }`}
        title={dept.name}
        subtitle={dept.degree}
        breadcrumbs={[
          { label: "Academics", href: "/#departments" },
          { label: dept.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={dept.lmsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13.5px] font-medium px-5 py-2 transition-colors"
          >
            Department LMS <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href="/curriculum-autonomous"
            className="inline-flex items-center gap-1 rounded-full border border-white/25 text-white hover:bg-white hover:text-black text-[13.5px] font-medium px-5 py-2 transition-colors"
          >
            Autonomous Syllabus
          </Link>
          {dept.established && (
            <span className="text-[12.5px] text-white/60 px-2">
              Est. {dept.established}
              {dept.intake ? ` · Intake: ${dept.intake}` : ""}
            </span>
          )}
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        {/* Hero Image + HoD Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {dept.heroImage && (
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-black/[0.08] bg-[#f5f5f7]">
              <img
                src={dept.heroImage}
                alt={dept.name}
                className="w-full h-full min-h-[240px] max-h-[340px] object-cover"
              />
            </div>
          )}

          <div
            className={`${
              dept.heroImage ? "lg:col-span-5" : "lg:col-span-12"
            } rounded-3xl bg-[#f5f5f7] border border-black/[0.06] p-6 flex flex-col justify-between`}
          >
            <div className="flex items-start gap-4">
              {dept.hod.photo && (
                <img
                  src={dept.hod.photo}
                  alt={dept.hod.name}
                  className="h-20 w-20 rounded-2xl object-cover object-top shrink-0 bg-white border border-black/[0.06]"
                />
              )}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  Head of Department
                </p>
                <h2 className="text-[20px] font-semibold text-[#1d1d1f] mt-0.5">
                  {dept.hod.name}
                </h2>
                <p className="text-[13px] text-black/65">
                  {dept.hod.designation}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-black/[0.08] space-y-1.5 text-[13px]">
              {dept.hod.email && (
                <a
                  href={`mailto:${dept.hod.email}`}
                  className="flex items-center gap-2 text-[#0066cc] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" /> {dept.hod.email}
                </a>
              )}
              {dept.hod.phone && (
                <p className="flex items-center gap-2 text-black/75">
                  <Phone className="h-3.5 w-3.5" /> {dept.hod.phone}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        {(dept.vision || (dept.mission && dept.mission.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {dept.vision && (
              <div className="md:col-span-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc] mb-2">
                  Department Vision
                </p>
                <p className="text-[16px] leading-[1.55] text-[#1d1d1f]">
                  &ldquo;{dept.vision}&rdquo;
                </p>
              </div>
            )}

            {dept.mission && dept.mission.length > 0 && (
              <div
                className={`${
                  dept.vision ? "md:col-span-7" : "md:col-span-12"
                } rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc] mb-3">
                  Department Mission
                </p>
                <ul className="space-y-2.5">
                  {dept.mission.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2.5 text-[14px] text-black/75 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#0071e3] shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* PEOs & PSOs */}
        {((dept.peos && dept.peos.length > 0) ||
          (dept.psos && dept.psos.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dept.peos && dept.peos.length > 0 && (
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
                <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-3">
                  Programme Educational Objectives (PEOs)
                </h3>
                <ul className="space-y-2 text-[13.5px] text-black/75">
                  {dept.peos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
            {dept.psos && dept.psos.length > 0 && (
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6">
                <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-3">
                  Programme Specific Outcomes (PSOs)
                </h3>
                <ul className="space-y-2 text-[13.5px] text-black/75">
                  {dept.psos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Laboratories */}
        {dept.labs && dept.labs.length > 0 && (
          <div>
            <div className="flex items-center gap-2 text-[#0066cc] mb-2">
              <Cpu className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Infrastructure
              </span>
            </div>
            <h3 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
              Laboratories &amp; Facilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {dept.labs.map((lab) => (
                <div
                  key={lab}
                  className="rounded-xl bg-[#f5f5f7] border border-black/[0.06] px-4 py-3 text-[14px] font-medium text-[#1d1d1f]"
                >
                  {lab}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Faculty List */}
        {dept.faculty && dept.faculty.length > 0 && (
          <div>
            <div className="flex items-center gap-2 text-[#0066cc] mb-2">
              <Users className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Academic Team
              </span>
            </div>
            <h3 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
              Faculty &amp; Staff ({dept.faculty.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {dept.faculty.map((f) => (
                <div
                  key={f}
                  className="rounded-xl bg-[#f5f5f7] border border-black/[0.05] px-4 py-2.5 text-[13.5px] font-medium text-[#1d1d1f]"
                >
                  {f}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Department Subpages */}
        {dept.subpages && dept.subpages.length > 0 && (
          <div>
            <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-4">
              Department Subpages &amp; Initiatives
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {dept.subpages.map((sp) => (
                <Link
                  key={sp.href}
                  href={sp.href}
                  className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] hover:bg-[#e5e5ea] border border-black/[0.08] px-4 py-2 text-[13px] font-medium text-[#1d1d1f] transition-colors"
                >
                  <span>{sp.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Department PDFs */}
        {dept.pdfs.length > 0 && (
          <div>
            <h3 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
              Newsletters, Placements &amp; Department PDFs
            </h3>
            <DocCardsGrid docs={dept.pdfs} />
          </div>
        )}
      </section>
    </SiteShell>
  );
}

