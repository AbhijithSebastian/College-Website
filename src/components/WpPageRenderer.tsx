"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "./PageHeader";
import { usePdfViewer } from "./PdfViewerContext";
import { WpPageData } from "@/lib/wp-content";
import { FileText, Eye, Download, ArrowUpRight, FolderOpen } from "lucide-react";

export function WpPageRenderer({ item }: { item: WpPageData }) {
  const { openDocument } = usePdfViewer();

  const typeLabel =
    item.type === "ajde_events"
      ? "Campus Event"
      : item.type === "3d-flip-book"
      ? "Publication / Flipbook"
      : item.type === "post"
      ? "Notice / Post"
      : "Institutional Page";

  return (
    <>
      <PageHeader
        eyebrow={typeLabel}
        title={item.title}
        breadcrumbs={[
          { label: "Directory", href: "/directory" },
          { label: item.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-[12px] text-black/55">
          {item.modified && (
            <span>
              Updated:{" "}
              {new Date(item.modified).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#0066cc] hover:underline"
          >
            Source Archive <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </PageHeader>

      <section className="max-w-[980px] mx-auto px-5 sm:px-6 py-10 space-y-10">
        {/* Event details */}
        {item.meta && item.meta.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {item.meta.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] px-4 py-3"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">
                  {row.label}
                </p>
                <p className="text-[15px] font-medium text-[#1d1d1f] mt-0.5">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Embedded flipbook publication */}
        {item.embedUrl && (
          <div className="space-y-3">
            <div className="rounded-2xl overflow-hidden border border-black/[0.08] bg-[#f5f5f7]">
              <iframe
                src={item.embedUrl}
                title={item.title}
                loading="lazy"
                className="w-full h-[70vh] min-h-[520px] border-0"
              />
            </div>
            <p className="text-[12.5px] text-black/55">
              The publication opens in a reader from the college archive.{" "}
              <a
                href={item.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066cc] hover:underline"
              >
                Open full screen
              </a>
              .
            </p>
          </div>
        )}

        {/* Extracted PDFs / Documents Bar */}
        {item.extractedPdfs.length > 0 && (
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.08] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-4 w-4 text-[#0071e3]" />
              <h2 className="text-[16px] font-semibold text-[#1d1d1f]">
                Attached Documents &amp; PDFs ({item.extractedPdfs.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.extractedPdfs.map((doc) => (
                <div
                  key={doc.url}
                  className="rounded-xl bg-white border border-black/[0.06] p-3.5 flex items-center justify-between gap-3"
                >
                  <span className="text-[13.5px] font-medium text-[#1d1d1f] line-clamp-2">
                    {doc.label}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        openDocument({ title: doc.label, url: doc.url })
                      }
                      aria-label={`Preview ${doc.label}`}
                      className="rounded-full bg-[#f5f5f7] hover:bg-[#e5e5ea] p-2 text-[#1d1d1f] transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${doc.label}`}
                      className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] p-2 text-white transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sanitized Page Content in Apple Typography */}
        {item.cleanHtml ? (
          <article
            className="wp-apple-prose text-[16px] leading-[1.65] text-[#1d1d1f]/85 space-y-4
              [&_h1]:text-[28px] [&_h1]:font-semibold [&_h1]:text-[#1d1d1f] [&_h1]:mt-8 [&_h1]:mb-3
              [&_h2]:text-[23px] [&_h2]:font-semibold [&_h2]:text-[#1d1d1f] [&_h2]:mt-8 [&_h2]:mb-3
              [&_h3]:text-[19px] [&_h3]:font-semibold [&_h3]:text-[#1d1d1f] [&_h3]:mt-6 [&_h3]:mb-2
              [&_h4]:text-[16px] [&_h4]:font-semibold [&_h4]:text-[#1d1d1f] [&_h4]:mt-4 [&_h4]:mb-1.5
              [&_p]:leading-[1.65] [&_p]:mb-3
              [&_a]:text-[#0066cc] [&_a]:underline [&_a]:underline-offset-2
              [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5
              [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5
              [&_img]:rounded-2xl [&_img]:border [&_img]:border-black/10 [&_img]:my-4 [&_img]:max-w-full [&_img]:h-auto
              [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-[14px] [&_table]:rounded-xl [&_table]:overflow-hidden [&_table]:border [&_table]:border-black/10
              [&_th]:bg-[#f5f5f7] [&_th]:text-left [&_th]:font-semibold [&_th]:p-3 [&_th]:border-b [&_th]:border-black/10
              [&_td]:p-3 [&_td]:border-b [&_td]:border-black/[0.07] [&_td]:align-top"
            dangerouslySetInnerHTML={{ __html: item.cleanHtml }}
          />
        ) : (
          <div className="rounded-2xl bg-[#f5f5f7] p-8 text-center">
            <FolderOpen className="h-8 w-8 text-[#0071e3] mx-auto mb-3" />
            <p className="text-[15px] text-black/70">
              This page primarily hosts downloadable PDFs or embedded media listed above.
            </p>
            <div className="mt-4">
              <Link
                href="/documents"
                className="inline-flex items-center rounded-full bg-[#0071e3] text-white text-[13px] font-medium px-4 py-2"
              >
                Open Document Vault
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

