"use client";

import React, { createContext, useContext, useState } from "react";
import { X, Download, ExternalLink, FileText } from "lucide-react";

interface ActiveDocument {
  title: string;
  url: string;
}

interface PdfViewerContextValue {
  openDocument: (doc: ActiveDocument) => void;
  closeDocument: () => void;
}

const PdfViewerContext = createContext<PdfViewerContextValue | null>(null);

export function usePdfViewer() {
  const ctx = useContext(PdfViewerContext);
  if (!ctx) {
    throw new Error("usePdfViewer must be used within PdfViewerProvider");
  }
  return ctx;
}

export function PdfViewerProvider({ children }: { children: React.ReactNode }) {
  const [activeDoc, setActiveDoc] = useState<ActiveDocument | null>(null);

  const isPdf = activeDoc ? /\.pdf($|\?)/i.test(activeDoc.url) : false;

  return (
    <PdfViewerContext.Provider
      value={{
        openDocument: (doc) => setActiveDoc(doc),
        closeDocument: () => setActiveDoc(null),
      }}
    >
      {children}

      {activeDoc && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="relative flex flex-col w-full max-w-5xl h-[86vh] rounded-2xl bg-white shadow-2xl border border-black/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Apple QuickLook Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#f5f5f7] border-b border-black/[0.1]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0071e3]/10 text-[#0071e3]">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#1d1d1f] truncate">
                    {activeDoc.title}
                  </p>
                  <p className="text-[11px] text-black/55 truncate">
                    Official SJCET Palai Document
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeDoc.url}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12px] font-medium px-3.5 py-1.5 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white hover:bg-black/[0.04] text-[#1d1d1f] text-[12px] font-medium px-3.5 py-1.5 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close document preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.06] hover:bg-black/[0.12] text-[#1d1d1f] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Preview Canvas */}
            <div className="flex-1 bg-[#e8e8ed] relative overflow-hidden">
              {isPdf ? (
                <iframe
                  src={activeDoc.url}
                  title={activeDoc.title}
                  className="w-full h-full border-0 bg-white"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-[#f5f5f7]">
                  <FileText className="h-12 w-12 text-[#0071e3] mb-3" />
                  <h3 className="text-lg font-semibold text-[#1d1d1f]">
                    Office Document Preview
                  </h3>
                  <p className="text-sm text-black/60 max-w-md mt-1 mb-5">
                    This file ({activeDoc.url.split(".").pop()?.toUpperCase()}) can be downloaded directly or opened in a new browser tab.
                  </p>
                  <a
                    href={activeDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-medium px-5 py-2.5 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Download Document
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </PdfViewerContext.Provider>
  );
}

