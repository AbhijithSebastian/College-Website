"use client";

import React from "react";
import { usePdfViewer } from "./PdfViewerContext";
import { FileText, Eye, Download } from "lucide-react";

interface DocItem {
  title: string;
  url: string;
  tag?: string;
  meta?: string;
}

function fileKind(url: string) {
  const path = url.split("?")[0].split("#")[0].toLowerCase();
  if (path.endsWith(".pdf")) return "PDF";
  if (path.endsWith(".doc") || path.endsWith(".docx")) return "DOC";
  if (
    path.endsWith(".xls") ||
    path.endsWith(".xlsx") ||
    path.endsWith(".csv")
  )
    return "XLS";
  if (/\.(jpe?g|png|gif|webp|avif|svg)$/.test(path)) return "IMG";
  return "FILE";
}

export function DocCardsGrid({
  docs,
  columns = 2,
}: {
  docs: DocItem[];
  columns?: 1 | 2 | 3;
}) {
  const { openDocument } = usePdfViewer();

  const gridClass =
    columns === 1
      ? "grid-cols-1"
      : columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2";

  return (
    <div className={`grid ${gridClass} gap-3`}>
      {docs.map((doc) => (
        <div
          key={`${doc.title}-${doc.url}`}
          className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block shrink-0 rounded-md bg-white border border-black/[0.08] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black/60">
                {fileKind(doc.url)}
              </span>
              {doc.tag && (
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  {doc.tag}
                </span>
              )}
            </div>
            <p className="text-[14px] font-medium text-[#1d1d1f] leading-snug">
              {doc.title}
            </p>
            {doc.meta && (
              <p className="text-[12px] text-black/50 mt-1">{doc.meta}</p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => openDocument({ title: doc.title, url: doc.url })}
              aria-label={`Preview ${doc.title}`}
              className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-black/[0.04] border border-black/[0.08] px-3 py-1.5 text-[12px] font-medium text-[#1d1d1f] transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preview</span>
            </button>
            <a
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download ${doc.title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SingleDocButton({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const { openDocument } = usePdfViewer();
  return (
    <button
      type="button"
      onClick={() => openDocument({ title, url })}
      className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13.5px] font-medium px-5 py-2.5 transition-colors"
    >
      <FileText className="h-4 w-4" />
      <span>{title}</span>
    </button>
  );
}

