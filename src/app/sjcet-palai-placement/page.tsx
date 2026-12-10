"use client";

import React, { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { PLACEMENT_DATA } from "@/data/institutional";
import { usePdfViewer } from "@/components/PdfViewerContext";
import { FileText, Mail, Phone, Briefcase, CheckCircle2 } from "lucide-react";

function PlacementContent() {
  const { openDocument } = usePdfViewer();
  const [pdfTab, setPdfTab] = useState<"placements" | "higher" | "nba">(
    "placements"
  );

  const activeList =
    pdfTab === "placements"
      ? PLACEMENT_DATA.pdfs
      : pdfTab === "higher"
      ? PLACEMENT_DATA.higherStudiesPdfs
      : PLACEMENT_DATA.nbaDeptPdfs;

  return (
    <>
      <PageHeader
        dark
        eyebrow="Training & Placement Cell"
        title="Placements at SJCET Palai"
        subtitle={PLACEMENT_DATA.vision}
        breadcrumbs={[{ label: "Placements" }]}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {PLACEMENT_DATA.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-[#1d1d1f] border border-white/10 p-4"
            >
              <p className="text-[28px] sm:text-[32px] font-semibold text-white">
                {s.value}
              </p>
              <p className="text-[12px] text-white/65 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-14">
        {/* Recruiter Logos */}
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0066cc] mb-2">
            Trusted By Industry Leaders
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <h2 className="text-[28px] font-semibold text-[#1d1d1f]">
              Our Key Recruiters
            </h2>
            <button
              type="button"
              onClick={() =>
                openDocument({
                  title: "All Recruiters Directory (PDF)",
                  url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/05/Company-Logo-of-Recruiters-2024.pdf",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-medium px-4 py-2 transition-colors self-start"
            >
              <FileText className="h-4 w-4" />
              View All Recruiters PDF
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {PLACEMENT_DATA.recruiterLogos.map((logo) => (
              <div
                key={logo.name}
                className="rounded-xl bg-[#f5f5f7] border border-black/[0.06] p-3 flex items-center justify-center h-24"
              >
                <img
                  src={logo.url}
                  alt={logo.name}
                  className="max-h-16 max-w-full object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>

          {/* 2024–25 Batch Recruiters Pill Cloud */}
          <div className="mt-6 rounded-2xl bg-[#f5f5f7] p-6 border border-black/[0.06]">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-black/50 mb-3">
              2024–25 Graduating Batch Recruiters
            </p>
            <div className="flex flex-wrap gap-2">
              {PLACEMENT_DATA.recruiters2024_25.map((r) => (
                <span
                  key={r}
                  className="rounded-full bg-white border border-black/[0.08] px-3 py-1 text-[12.5px] font-medium text-[#1d1d1f]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Placement Reports & Higher Studies PDFs */}
        <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.06] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-[24px] font-semibold text-[#1d1d1f]">
                Placement &amp; Higher Studies Records
              </h2>
              <p className="text-[14px] text-black/65 mt-1">
                Verified batch-wise placement lists, NBA records, and higher
                studies disclosures.
              </p>
            </div>
            <div className="inline-flex rounded-full bg-white p-1 border border-black/[0.08] self-start">
              {(
                [
                  { id: "placements", label: "Placements" },
                  { id: "higher", label: "Higher Studies" },
                  { id: "nba", label: "NBA Dept" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPdfTab(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                    pdfTab === t.id
                      ? "bg-[#1d1d1f] text-white"
                      : "text-black/60 hover:text-[#1d1d1f]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeList.map((doc) => (
              <button
                key={doc.title}
                type="button"
                onClick={() => openDocument(doc)}
                className="text-left rounded-xl bg-white hover:shadow-xs border border-black/[0.06] p-4 flex items-center justify-between gap-3 transition-shadow"
              >
                <span className="text-[13.5px] font-medium text-[#1d1d1f]">
                  {doc.title}
                </span>
                <FileText className="h-4 w-4 text-[#0071e3] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Mission & Student Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <div className="flex items-center gap-2 text-[#0066cc] mb-3">
              <Briefcase className="h-4 w-4" />
              <h3 className="text-[16px] font-semibold text-[#1d1d1f]">
                Cell Mission
              </h3>
            </div>
            <ul className="space-y-2.5">
              {PLACEMENT_DATA.mission.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-2.5 text-[14px] text-black/75"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0071e3] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h3 className="text-[16px] font-semibold text-[#1d1d1f] mb-3">
              Student Placement Guidelines
            </h3>
            <ul className="space-y-2.5">
              {PLACEMENT_DATA.guidelines.map((g) => (
                <li
                  key={g}
                  className="flex items-start gap-2.5 text-[14px] text-black/75"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3] shrink-0 mt-2" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Placement Contacts */}
        <div>
          <h2 className="text-[24px] font-semibold text-[#1d1d1f] mb-5">
            Corporate Relations Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PLACEMENT_DATA.contacts.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-5 flex items-start gap-4"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-20 w-20 rounded-2xl object-cover shrink-0 bg-white"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                    {c.role}
                  </p>
                  <h3 className="text-[18px] font-semibold text-[#1d1d1f]">
                    {c.name}
                  </h3>
                  <p className="text-[13px] text-black/70 mt-1">{c.bio}</p>
                  <div className="mt-2.5 flex flex-wrap gap-3 text-[12.5px] text-[#0066cc]">
                    <a
                      href={`mailto:${c.email}`}
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" /> {c.email}
                    </a>
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" /> {c.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function PlacementPage() {
  return (
    <SiteShell>
      <PlacementContent />
    </SiteShell>
  );
}

