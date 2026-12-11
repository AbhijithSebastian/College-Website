"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { ADMISSIONS_DATA } from "@/data/institutional";
import { usePdfViewer } from "@/components/PdfViewerContext";
import { FileText, Eye, Download } from "lucide-react";

function BrochuresContent() {
  const { openDocument } = usePdfViewer();

  return (
    <>
      <PageHeader
        eyebrow="Admissions Downloads"
        title="Prospectus & Brochures"
        subtitle="Instant QuickLook preview and PDF downloads for all B.Tech, Lateral Entry, Working Professionals, M.Tech, MBA, MCA, and Integrated MCA programmes."
        breadcrumbs={[
          { label: "Admissions", href: "/admission-overview" },
          { label: "Prospectus & Brochures" },
        ]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADMISSIONS_DATA.brochures.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0071e3] border border-black/[0.06] mb-4">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="text-[18px] font-semibold text-[#1d1d1f]">
                  {b.title}
                </h2>
                <p className="text-[12px] text-black/55 mt-1">
                  PDF Document · {b.pages}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openDocument({ title: b.title, url: b.url })}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-black/[0.04] border border-black/[0.1] text-[#1d1d1f] text-[12.5px] font-medium py-2 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12.5px] font-medium py-2 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function BrochuresPage() {
  return (
    <SiteShell>
      <BrochuresContent />
    </SiteShell>
  );
}

