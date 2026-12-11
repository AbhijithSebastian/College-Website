"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  FileText,
  Phone,
  Award,
  Building2,
  Calendar,
  BookOpen,
  Briefcase,
  Layers,
} from "lucide-react";
import { SITE_BRAND } from "@/data/navigation";
import {
  MARQUEE_NOTICE,
  VISION_MISSION,
  AUTONOMOUS_UPDATES,
  ANNOUNCEMENTS,
  CAMPUS_EVENTS_LIST,
  UNIVERSITY_ALERTS,
  DEPARTMENTS,
  COLLABORATIONS,
  CAMPUS_ACTIVITIES,
  ENTREPRENEURIAL_INITIATIVES,
  PROFESSIONAL_SOCIETIES,
  ACHIEVEMENTS_AWARDS,
} from "@/data/homepage";
import { usePdfViewer } from "./PdfViewerContext";
import { VideoHeroSection } from "./VideoHeroSection";

export function HomeClient() {
  const { openDocument } = usePdfViewer();
  const [activeExamTab, setActiveExamTab] = useState(
    AUTONOMOUS_UPDATES[0].group
  );
  const [deptFilter, setDeptFilter] = useState<"ALL" | "UG" | "PG" | "PHD">(
    "ALL"
  );

  const selectedExamGroup =
    AUTONOMOUS_UPDATES.find((g) => g.group === activeExamTab) ??
    AUTONOMOUS_UPDATES[0];

  const filteredDepartments = DEPARTMENTS.filter((d) => {
    if (deptFilter === "ALL") return true;
    if (deptFilter === "UG") return d.degree.includes("B.Tech");
    if (deptFilter === "PG")
      return (
        d.degree.includes("M.Tech") ||
        d.degree.includes("MBA") ||
        d.degree.includes("MCA")
      );
    if (deptFilter === "PHD") return d.degree.includes("PhD");
    return true;
  });

  return (
    <div className="bg-white">
      {/* USF-Inspired Full-Bleed SJCET Campus Video Hero + Start Your Journey Strip */}
      <VideoHeroSection />

      {/* Slim Apple Store-style Announcement Ribbon */}
      <div className="bg-[#f5f5f7] border-b border-black/[0.06] py-2.5 px-4 text-center">
        <p className="text-[12px] sm:text-[13px] text-[#1d1d1f] flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c83e2b]" />
            {MARQUEE_NOTICE.label}
          </span>
          <a
            href={MARQUEE_NOTICE.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#0066cc] font-medium hover:underline"
          >
            Register now <ChevronRight className="h-3.5 w-3.5" />
          </a>
          <span className="hidden md:inline text-black/25">|</span>
          <span className="hidden md:inline-flex items-center gap-1 text-black/65">
            <Phone className="h-3 w-3" /> Helpline: {SITE_BRAND.helplines.primary}
          </span>
        </p>
      </div>

      {/* SILVER JUBILEE IDENTITY & KEY METRICS (Cardless Editorial Band) */}
      <section className="bg-white text-[#1d1d1f] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-9 border-b border-black/[0.08]">
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <img
                src={SITE_BRAND.logoUrl}
                alt="St. Joseph's College of Engineering and Technology Palai Autonomous - Silver Jubilee 2002-2027"
                className="w-full max-w-[360px] h-auto object-contain"
              />
            </div>
            <div className="md:col-span-7 text-center md:text-left">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b0842c] mb-1.5">
                {SITE_BRAND.jubilee} · UGC &amp; KTU Autonomous
              </p>
              <p className="text-[16px] sm:text-[18px] leading-[1.45] text-black/75">
                {SITE_BRAND.tagline}. Managed by the Diocesan Technical Education
                Trust, Palai — delivering engineering, computing, and management
                education that works.
              </p>
              <div className="mt-3.5 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-[14px] font-semibold">
                <Link
                  href="/sjcet-overview"
                  className="text-[#0066cc] hover:underline inline-flex items-center gap-0.5"
                >
                  About SJCET <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/leadership"
                  className="text-[#0066cc] hover:underline inline-flex items-center gap-0.5"
                >
                  Leadership <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/documents"
                  className="text-[#0066cc] hover:underline inline-flex items-center gap-0.5"
                >
                  Official Disclosures <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:divide-x lg:divide-black/[0.08] text-center">
            <div className="px-4">
              <p className="text-[32px] sm:text-[38px] font-bold tracking-tight text-[#1d1d1f]">
                2002
              </p>
              <p className="text-[13px] text-black/60 mt-1">Year Established</p>
            </div>
            <div className="px-4">
              <p className="text-[32px] sm:text-[38px] font-bold tracking-tight text-[#1d1d1f]">
                12
              </p>
              <p className="text-[13px] text-black/60 mt-1">
                Academic Departments
              </p>
            </div>
            <div className="px-4">
              <p className="text-[32px] sm:text-[38px] font-bold tracking-tight text-[#1d1d1f]">
                NBA &amp; NAAC
              </p>
              <p className="text-[13px] text-black/60 mt-1">
                Accredited Programmes
              </p>
            </div>
            <div className="px-4">
              <p className="text-[32px] sm:text-[38px] font-bold tracking-tight text-[#1d1d1f]">
                Autonomous
              </p>
              <p className="text-[13px] text-black/60 mt-1">
                UGC &amp; KTU Conferred
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HERO 2: Dark Canvas — Autonomous Excellence & Quality */}
      <section className="relative bg-[#000000] text-[#f5f5f7] overflow-hidden mb-3">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 py-16 sm:py-24 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2997ff] mb-2">
            Quality &amp; Academic Autonomy
          </p>
          <h2 className="text-[34px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.07] tracking-[-0.015em]">
            Autonomous. Accredited. Future-Ready.
          </h2>
          <p className="mt-3 text-[18px] sm:text-[22px] text-white/75 max-w-2xl mx-auto leading-[1.3]">
            Conferred Autonomous Status by UGC and APJ Abdul Kalam Technological
            University (KTU). Designed for agile curricula, industry labs, and
            timely assessments.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/iqac"
              className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[16px] font-medium px-6 py-2.5 transition-colors"
            >
              Quality Assurance (IQAC)
            </Link>
            <Link
              href="/curriculum-autonomous"
              className="rounded-full border border-white/30 text-white hover:bg-white hover:text-black text-[16px] font-medium px-6 py-2.5 transition-colors"
            >
              Autonomous Syllabus
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {[
              { label: "UGC Autonomous", href: "/iqac" },
              { label: "NBA Accredited", href: "/nba-2" },
              { label: "NAAC Accredited", href: "/naac" },
              { label: "NIRF Ranked", href: "/nirf" },
              { label: "ISO Certified", href: "/iso" },
            ].map((badge) => (
              <Link
                key={badge.label}
                href={badge.href}
                className="rounded-xl bg-[#1d1d1f] hover:bg-[#2a2a2d] border border-white/10 px-4 py-3 text-[13px] font-medium text-white/90 transition-colors"
              >
                {badge.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HERO 3: Light Surface — Admissions & Helplines */}
      <section className="relative bg-[#f5f5f7] text-[#1d1d1f] overflow-hidden mb-3">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 py-14 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 text-center md:text-left">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc] mb-2">
                Admissions 2026–27
              </p>
              <h2 className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.015em]">
                Start your engineering, management, or doctoral journey.
              </h2>
              <p className="mt-3 text-[17px] text-black/70 leading-[1.45]">
                9 B.Tech streams, Lateral Entry, Working Professionals, 4
                M.Tech specializations, MBA, MCA, 5-Year Integrated MCA, and PhD
                programmes.
              </p>

              <div className="mt-5 space-y-1.5 text-[14px] text-black/75">
                <p>
                  <strong className="font-semibold text-[#1d1d1f]">
                    Admissions Helpline:
                  </strong>{" "}
                  +91 8078 925 111 · +91 8078 925 222 (NRI)
                </p>
                <p>
                  <strong className="font-semibold text-[#1d1d1f]">
                    Office Landline:
                  </strong>{" "}
                  04822 239 700, 04822 239 712
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <a
                  href="https://admission.sjcetpalai.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-medium px-5 py-2.5 transition-colors"
                >
                  Apply Online
                </a>
                <Link
                  href="/admission-overview"
                  className="rounded-full border border-[#0066cc] text-[#0066cc] hover:bg-[#0066cc] hover:text-white text-[15px] font-medium px-5 py-2.5 transition-colors"
                >
                  Admission Guide
                </Link>
                <Link
                  href="/sjcet-palai-scholarships"
                  className="inline-flex items-center gap-1 text-[15px] font-medium text-[#0066cc] hover:underline px-2"
                >
                  Scholarships <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="rounded-3xl bg-white p-6 border border-black/[0.06] shadow-sm max-w-[300px] w-full text-center">
                <img
                  src={SITE_BRAND.admissionImageUrl}
                  alt="SJCET Palai Admissions"
                  className="w-44 h-44 object-contain mx-auto"
                />
                <Link
                  href="/brochures"
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[#0066cc] hover:underline"
                >
                  Download Prospectus &amp; Brochures{" "}
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2-COLUMN APPLE BENTO GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-5 grid grid-cols-1 md:grid-cols-2 gap-6 py-4 mb-4">
        {/* TILE 1 (Dark): Autonomous Updates & Exams */}
        <div className="rounded-2xl bg-[#000000] text-[#f5f5f7] p-7 sm:p-10 flex flex-col justify-between min-h-[500px]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#2997ff]">
                What&apos;s New · Autonomous
              </span>
              <Link
                href={selectedExamGroup.moreHref}
                className="inline-flex items-center gap-0.5 text-[12px] text-[#2997ff] hover:underline"
              >
                Show All <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Autonomous Updates &amp; Exams
            </h3>

            {/* Pill Switcher */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {AUTONOMOUS_UPDATES.map((grp) => {
                const active = grp.group === activeExamTab;
                return (
                  <button
                    key={grp.group}
                    type="button"
                    onClick={() => setActiveExamTab(grp.group)}
                    className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      active
                        ? "bg-white text-black"
                        : "bg-white/10 text-white/75 hover:bg-white/20"
                    }`}
                  >
                    {grp.group}
                  </button>
                );
              })}
            </div>

            {/* Active Group Items */}
            <div className="mt-6 space-y-3">
              {selectedExamGroup.items.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() =>
                    openDocument({ title: item.title, url: item.href })
                  }
                  className="w-full text-left group rounded-xl bg-[#1d1d1f] hover:bg-[#28282b] border border-white/10 p-4 transition-colors flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[14px] font-medium text-white group-hover:text-[#2997ff] transition-colors">
                      {item.title}
                    </p>
                    {item.date && (
                      <p className="text-[11px] text-white/50 mt-1">
                        {item.category} · {item.date}
                      </p>
                    )}
                  </div>
                  <FileText className="h-4 w-4 shrink-0 text-[#2997ff] mt-0.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-4 text-[13px]">
            <Link href="/exam-controller" className="text-[#2997ff] hover:underline">
              Controller of Examinations ›
            </Link>
            <Link href="/results" className="text-[#2997ff] hover:underline">
              Results ›
            </Link>
            <Link href="/forms" className="text-[#2997ff] hover:underline">
              Exam Forms ›
            </Link>
          </div>
        </div>

        {/* TILE 2 (Light): Announcements, Events & KTU Alerts */}
        <div className="rounded-2xl bg-[#f5f5f7] text-[#1d1d1f] p-7 sm:p-10 flex flex-col justify-between min-h-[500px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0066cc] mb-2">
              Campus Noticeboard
            </p>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Announcements, Events &amp; KTU Alerts
            </h3>

            {/* Announcements */}
            <div className="mt-5 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">
                Announcements
              </p>
              {ANNOUNCEMENTS.map((a) =>
                a.isPdf ? (
                  <button
                    key={a.title}
                    type="button"
                    onClick={() => openDocument({ title: a.title, url: a.href })}
                    className="w-full text-left rounded-xl bg-white hover:shadow-xs border border-black/[0.06] p-3.5 flex items-center justify-between gap-3 transition-shadow"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#1d1d1f]">
                        {a.title}
                      </p>
                      <p className="text-[11px] text-black/50 mt-0.5">
                        {a.date}
                      </p>
                    </div>
                    <FileText className="h-4 w-4 text-[#0071e3] shrink-0" />
                  </button>
                ) : (
                  <a
                    key={a.title}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl bg-white hover:shadow-xs border border-black/[0.06] p-3.5 flex items-center justify-between gap-3 transition-shadow"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#1d1d1f]">
                        {a.title}
                      </p>
                      <p className="text-[11px] text-black/50 mt-0.5">
                        {a.category}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#0071e3] shrink-0" />
                  </a>
                )
              )}
            </div>

            {/* Upcoming / Featured Event */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-2">
                Featured Events
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CAMPUS_EVENTS_LIST.map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-xl bg-white border border-black/[0.06] p-3"
                  >
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      <Calendar className="h-3 w-3" /> {ev.dateBadge}
                    </span>
                    <p className="text-[13px] font-semibold text-[#1d1d1f] mt-1 line-clamp-2">
                      {ev.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* University Alerts */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">
                  University (KTU) Alerts
                </p>
                <a
                  href="https://ktu.edu.in/Menu/announcements"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium text-[#0066cc] hover:underline"
                >
                  View All on KTU ↗
                </a>
              </div>
              <ul className="space-y-1.5">
                {UNIVERSITY_ALERTS.map((u) => (
                  <li key={u.title}>
                    <button
                      type="button"
                      onClick={() => openDocument({ title: u.title, url: u.href })}
                      className="text-left text-[13px] text-[#1d1d1f]/85 hover:text-[#0066cc] flex items-center gap-2 py-0.5"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#0071e3] shrink-0" />
                      <span className="line-clamp-1">{u.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* TILE 3 (Light): Vision & Mission */}
        <div className="rounded-2xl bg-[#f5f5f7] text-[#1d1d1f] p-7 sm:p-10 flex flex-col justify-between min-h-[420px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0066cc] mb-2">
              Purpose &amp; Philosophy
            </p>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Vision &amp; Mission
            </h3>

            <div className="mt-6 rounded-2xl bg-white border border-black/[0.06] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc] mb-1.5">
                Our Vision
              </p>
              <p className="text-[15px] leading-[1.5] text-[#1d1d1f]">
                &ldquo;{VISION_MISSION.vision}&rdquo;
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">
                Our Mission
              </p>
              {VISION_MISSION.mission.map((m, idx) => (
                <div
                  key={m}
                  className="flex items-start gap-3 rounded-xl bg-white/80 border border-black/[0.05] p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3] text-[12px] font-semibold">
                    {idx + 1}
                  </span>
                  <p className="text-[13.5px] leading-[1.45] text-black/80">
                    {m}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TILE 4 (Dark): Placements & Career Launchpad */}
        <div className="rounded-2xl bg-[#1d1d1f] text-[#f5f5f7] p-7 sm:p-10 flex flex-col justify-between min-h-[420px]">
          <div>
            <div className="flex items-center gap-2 text-[#2997ff] mb-2">
              <Briefcase className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-widest">
                Training &amp; Placement Cell
              </span>
            </div>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Placements &amp; Global Careers
            </h3>
            <p className="mt-3 text-[15px] text-white/75 leading-[1.5]">
              Dedicated placement &amp; career guidance cell preparing B.Tech,
              M.Tech, MCA, and MBA graduates through aptitude, coding bootcamps,
              and corporate partnerships.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                href="/sjcet-palai-placement"
                className="rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-4 transition-colors"
              >
                <p className="text-[14px] font-semibold text-white">
                  Placement Cell
                </p>
                <p className="text-[12px] text-white/60 mt-1">
                  Recruiters, stats &amp; placement process
                </p>
              </Link>
              <Link
                href="/sjcet-industrial-consultancy"
                className="rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-4 transition-colors"
              >
                <p className="text-[14px] font-semibold text-white">
                  Industrial Consultancy
                </p>
                <p className="text-[12px] text-white/60 mt-1">
                  Industry projects &amp; R&amp;D partnerships
                </p>
              </Link>
              <Link
                href="/sdc"
                className="rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-4 transition-colors"
              >
                <p className="text-[14px] font-semibold text-white">
                  Software Dev Center
                </p>
                <p className="text-[12px] text-white/60 mt-1">
                  Student engineering &amp; campus apps
                </p>
              </Link>
              <Link
                href="/sjcet-palai-alumni-association-sjcetpaan"
                className="rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-4 transition-colors"
              >
                <p className="text-[14px] font-semibold text-white">
                  SJCETPAAN Alumni
                </p>
                <p className="text-[12px] text-white/60 mt-1">
                  Global alumni mentorship network
                </p>
              </Link>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/sjcet-palai-placement"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2 transition-colors"
            >
              Explore Placements <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* TILE 5 (Dark): Entrepreneurial Initiatives */}
        <div className="rounded-2xl bg-[#000000] text-[#f5f5f7] p-7 sm:p-10 flex flex-col justify-between min-h-[400px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#2997ff] mb-2">
              Startups &amp; Prototyping
            </p>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Entrepreneurial Initiatives
            </h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ENTREPRENEURIAL_INITIATIVES.map((item) =>
                item.external ? (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl bg-[#1d1d1f] hover:bg-[#262629] border border-white/10 p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-semibold text-white group-hover:text-[#2997ff]">
                        {item.title}
                      </p>
                      <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-[#2997ff]" />
                    </div>
                    <p className="text-[11px] text-[#2997ff] mt-0.5">
                      {item.subtitle}
                    </p>
                    <p className="text-[12.5px] text-white/65 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </a>
                ) : (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-xl bg-[#1d1d1f] hover:bg-[#262629] border border-white/10 p-4 transition-colors"
                  >
                    <p className="text-[15px] font-semibold text-white group-hover:text-[#2997ff]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#2997ff] mt-0.5">
                      {item.subtitle}
                    </p>
                    <p className="text-[12.5px] text-white/65 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* TILE 6 (Light): Official Documents & PDF Vault */}
        <div className="rounded-2xl bg-[#f5f5f7] text-[#1d1d1f] p-7 sm:p-10 flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex items-center gap-2 text-[#0066cc] mb-2">
              <Layers className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-widest">
                Quick Look Archive
              </span>
            </div>
            <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.01em]">
              Official PDFs &amp; Statutory Disclosures
            </h3>
            <p className="mt-3 text-[15px] text-black/65 leading-[1.5]">
              Preview or download every AICTE EOA Report (2002–2027), NBA &amp;
              NAAC accreditation certificate, UGC/KTU autonomous order, and
              examination circular from one searchable hub.
            </p>

            <div className="mt-6 space-y-2">
              {[
                {
                  title: "Mandatory Disclosure 2025",
                  url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Mandatory-Disclosure-2025.pdf",
                },
                {
                  title: "AICTE EOA Report 2026–2027",
                  url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/EOA-Report-2026-2027.pdf",
                },
                {
                  title: "Autonomous Status Order by UGC",
                  url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Autonomous-Status_UGC-Order_No.F.2-102023AC-Policy-10-07-2024-3.pdf",
                },
                {
                  title: "External Peer Team Academic Audit (July 2026)",
                  url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/09/SJCET-Extrnal-Peer-Team-Report_July-2026.pdf",
                },
              ].map((doc) => (
                <button
                  key={doc.title}
                  type="button"
                  onClick={() => openDocument(doc)}
                  className="w-full text-left rounded-xl bg-white hover:shadow-xs border border-black/[0.06] px-4 py-3 flex items-center justify-between gap-2 transition-shadow"
                >
                  <span className="text-[13.5px] font-medium text-[#1d1d1f]">
                    {doc.title}
                  </span>
                  <span className="text-[11px] font-medium text-[#0066cc] shrink-0">
                    Preview PDF ›
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/documents"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2 transition-colors"
            >
              Open Full Document Vault <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12 ACADEMIC DEPARTMENTS DIRECTORY */}
      <section
        id="departments"
        className="max-w-[1440px] mx-auto px-4 sm:px-5 py-16 sm:py-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0066cc] mb-2">
              Academics &amp; Research
            </p>
            <h2 className="text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1d1d1f]">
              12 Specialized Departments.
            </h2>
          </div>

          <div className="inline-flex rounded-full bg-[#f5f5f7] p-1 border border-black/[0.06] self-start">
            {(
              [
                { id: "ALL", label: "All (12)" },
                { id: "UG", label: "B.Tech" },
                { id: "PG", label: "M.Tech / MBA / MCA" },
                { id: "PHD", label: "PhD" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDeptFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                  deptFilter === tab.id
                    ? "bg-white text-[#1d1d1f] shadow-xs"
                    : "text-black/60 hover:text-[#1d1d1f]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredDepartments.map((dept) => (
            <div
              key={dept.slug}
              className="group rounded-2xl bg-[#f5f5f7] hover:bg-[#efeff4] border border-black/[0.05] p-7 sm:p-8 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1d1d1f] border border-black/[0.06]">
                    {dept.code}
                  </span>
                  {dept.nbaNote && (
                    <span className="text-[11px] font-medium text-[#0066cc]">
                      {dept.nbaNote}
                    </span>
                  )}
                </div>

                <h3 className="text-[19px] font-semibold text-[#1d1d1f] leading-snug">
                  {dept.name}
                </h3>
                <p className="text-[12px] font-medium text-black/50 mt-1">
                  {dept.degree}
                </p>
                <p className="text-[13.5px] text-black/70 mt-3 leading-relaxed">
                  {dept.tagline}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.07] flex items-center justify-between text-[13px]">
                <Link
                  href={`/${dept.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-[#0066cc] hover:underline"
                >
                  Explore Department <ChevronRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={dept.lmsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black/55 hover:text-[#0066cc] text-[12px]"
                >
                  LMS ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COLLABORATIONS & MoUs */}
      <section className="bg-[#f5f5f7] py-16 sm:py-24 mb-3">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0066cc] mb-2">
              Industry &amp; Academic Alliances
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1d1d1f]">
              Collaborations &amp; MoUs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {COLLABORATIONS.map((c) => {
              const content = (
                <div className="h-full rounded-2xl bg-white border border-black/[0.06] p-7 sm:p-8 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Building2 className="h-5 w-5 text-[#0071e3]" />
                      <span className="text-[11px] font-medium text-black/50">
                        {c.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[18px] font-semibold text-[#1d1d1f]">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-black/65 leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[#0066cc]">
                    Learn more{" "}
                    {c.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              );

              return c.external ? (
                <a
                  key={c.title}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <Link key={c.title} href={c.href}>
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAMPUS ACTIVITIES & PROFESSIONAL SOCIETIES */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-5 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Campus Activities */}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0066cc] mb-2">
              Life Beyond Classrooms
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] mb-6">
              Campus Activities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CAMPUS_ACTIVITIES.map((act) =>
                act.external ? (
                  <a
                    key={act.title}
                    href={act.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] p-6 sm:p-7 transition-colors"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      {act.subtitle}
                    </p>
                    <h3 className="text-[18px] font-semibold text-[#1d1d1f] mt-1">
                      {act.title} ↗
                    </h3>
                    <p className="text-[13px] text-black/65 mt-2 leading-relaxed">
                      {act.description}
                    </p>
                  </a>
                ) : (
                  <Link
                    key={act.title}
                    href={act.href}
                    className="rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] p-6 sm:p-7 transition-colors"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      {act.subtitle}
                    </p>
                    <h3 className="text-[18px] font-semibold text-[#1d1d1f] mt-1">
                      {act.title}
                    </h3>
                    <p className="text-[13px] text-black/65 mt-2 leading-relaxed">
                      {act.description}
                    </p>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Professional Societies */}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0066cc] mb-2">
              Student Chapters
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] mb-6">
              Professional Societies
            </h2>
            <div className="space-y-4">
              {PROFESSIONAL_SOCIETIES.map((soc) => (
                <Link
                  key={soc.code}
                  href={soc.href}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] p-5 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[12px] font-bold text-[#1d1d1f] border border-black/[0.06]">
                      {soc.code}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#1d1d1f]">
                        {soc.title}
                      </h3>
                      <p className="text-[12.5px] text-black/65 mt-0.5">
                        {soc.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-black/40 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & AWARDS (Dark Showcase Strip) */}
      <section className="bg-[#000000] text-[#f5f5f7] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2997ff] mb-2">
              Recognition &amp; Milestones
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-semibold leading-[1.1] tracking-[-0.015em]">
              Achievements &amp; Awards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ACHIEVEMENTS_AWARDS.map((aw) => (
              <div
                key={aw.title}
                className="rounded-2xl bg-[#1d1d1f] border border-white/10 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <Award className="h-6 w-6 text-[#2997ff] mb-4" />
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2997ff]">
                    {aw.badge}
                  </p>
                  <h3 className="mt-1.5 text-[20px] font-semibold text-white leading-snug">
                    {aw.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-white/70 leading-relaxed">
                    {aw.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white hover:text-black text-white text-[14px] font-medium px-6 py-2.5 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Browse Complete Site Directory (All Pages &amp; Subpages)
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

