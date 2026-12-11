"use client";

import React, { useState, useMemo } from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SITE_DOCUMENTS, DocumentItem } from "@/data/pdfs";
import { usePdfViewer } from "@/components/PdfViewerContext";
import { Search, FileText, Download, Eye } from "lucide-react";

const CATEGORIES = [
  "All",
  "Autonomous & Governance",
  "Accreditation (NBA / NAAC)",
  "AICTE EOA & Disclosures",
  "Examinations & Results",
  "Academic & Syllabus",
  "Feedback & Compliance",
  "Campus Notices",
] as const;

function DocumentsContent() {
  const { openDocument } = usePdfViewer();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered: DocumentItem[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SITE_DOCUMENTS.filter((doc) => {
      const catMatch = category === "All" || doc.category === category;
      const textMatch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.sourceSection.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [search, category]);

  return (
    <>
      <PageHeader
        eyebrow="Official Archive"
        title="Documents, Circulars & PDFs"
        subtitle="Centralized, searchable archive of statutory disclosures, AICTE EOA reports (2002–2027), NBA & NAAC certificates, UGC autonomous orders, and examination circulars."
        breadcrumbs={[{ label: "Documents & PDF Vault" }]}
      >
        <div className="max-w-xl relative">
          <Search className="h-4 w-4 text-black/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title, year, NBA, EOA, exam, or circular..."
            className="w-full rounded-full bg-white border border-black/[0.12] pl-11 pr-4 py-2.5 text-[14px] text-[#1d1d1f] placeholder:text-black/40 focus:outline-none focus:border-[#0071e3]"
          />
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-10">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                category === cat
                  ? "bg-[#1d1d1f] text-white"
                  : "bg-[#f5f5f7] text-[#1d1d1f]/75 hover:bg-[#ebebef]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-[12px] text-black/55 mb-4">
          Showing {filtered.length} of {SITE_DOCUMENTS.length} verified documents
        </p>

        <div className="divide-y divide-black/[0.08] border border-black/[0.08] rounded-2xl bg-white overflow-hidden">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#f5f5f7]/60 transition-colors"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0071e3]/10 text-[#0071e3]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-[#1d1d1f] leading-snug">
                    {doc.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-black/55">
                    <span className="font-medium text-[#0066cc]">
                      {doc.category}
                    </span>
                    <span>· {doc.fileType}</span>
                    {doc.date && <span>· {doc.date}</span>}
                    <span className="hidden md:inline">
                      · {doc.sourceSection}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    openDocument({ title: doc.title, url: doc.url })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] text-[12.5px] font-medium px-3.5 py-1.5 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12.5px] font-medium px-3.5 py-1.5 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Open</span>
                </a>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="p-10 text-center text-black/55 text-[14px]">
              No matching documents found. Try clearing your search filter.
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function DocumentsPage() {
  return (
    <SiteShell>
      <DocumentsContent />
    </SiteShell>
  );
}

