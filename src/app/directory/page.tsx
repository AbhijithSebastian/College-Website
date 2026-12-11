"use client";

import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { TOP_NAV_CATEGORIES, FOOTER_COLUMNS } from "@/data/navigation";
import { usePdfViewer } from "@/components/PdfViewerContext";
import { WpLiveDirectory } from "@/components/WpLiveDirectory";
import { ArrowUpRight, FileText, ChevronRight } from "lucide-react";

function DirectoryContent() {
  const { openDocument } = usePdfViewer();

  return (
    <>
      <PageHeader
        eyebrow="Complete Index"
        title="SJCET Palai Site Directory"
        subtitle="Every section, department, portal, examination service, and statutory document organized into a clean, single-page index."
        breadcrumbs={[{ label: "Site Directory" }]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <WpLiveDirectory />

        {TOP_NAV_CATEGORIES.filter((c) => c.columns).map((cat) => (
          <div
            key={cat.id}
            className="border-b border-black/[0.08] pb-10 last:border-b-0"
          >
            <h2 className="text-[24px] font-semibold text-[#1d1d1f] mb-6">
              {cat.label}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cat.columns?.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-3">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        {item.isPdf ? (
                          <button
                            type="button"
                            onClick={() =>
                              openDocument({
                                title: item.label,
                                url: item.href,
                              })
                            }
                            className="inline-flex items-start gap-1.5 text-left text-[14px] text-[#0066cc] hover:underline"
                          >
                            <FileText className="h-3.5 w-3.5 shrink-0 mt-1" />
                            <span>{item.label}</span>
                          </button>
                        ) : item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[14px] text-[#1d1d1f] hover:text-[#0066cc]"
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-[14px] text-[#1d1d1f] hover:text-[#0066cc]"
                          >
                            <span>{item.label}</span>
                            <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div>
          <h2 className="text-[24px] font-semibold text-[#1d1d1f] mb-6">
            Additional Statutory &amp; Campus Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div
                key={col.heading}
                className="rounded-2xl bg-[#f5f5f7] p-5 border border-black/[0.05]"
              >
                <h3 className="text-[13px] font-semibold text-[#1d1d1f] mb-3">
                  {col.heading}
                </h3>
                <ul className="space-y-1.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      {item.isPdf ? (
                        <button
                          type="button"
                          onClick={() =>
                            openDocument({ title: item.label, url: item.href })
                          }
                          className="text-left text-[13px] text-[#0066cc] hover:underline"
                        >
                          {item.label}
                        </button>
                      ) : item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-black/75 hover:text-[#0066cc]"
                        >
                          {item.label} ↗
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-[13px] text-black/75 hover:text-[#0066cc]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function DirectoryPage() {
  return (
    <SiteShell>
      <DirectoryContent />
    </SiteShell>
  );
}

