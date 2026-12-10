"use client";

import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS, SITE_BRAND } from "@/data/navigation";
import { usePdfViewer } from "./PdfViewerContext";
import { ArrowUpRight, FileText } from "lucide-react";

export function SiteFooter() {
  const { openDocument } = usePdfViewer();

  return (
    <footer className="bg-[#f5f5f7] text-black/[0.56] text-[12px] leading-[1.33] mt-3">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
        {/* Band 1: Institutional Footnote & Helplines */}
        <div className="pt-6 pb-4 border-b border-black/[0.14] space-y-2">
          <p>
            <strong className="font-semibold text-[#1d1d1f]">
              {SITE_BRAND.fullName} ({SITE_BRAND.status})
            </strong>{" "}
            — {SITE_BRAND.jubilee}. {SITE_BRAND.tagline}.
          </p>
          <p>
            Address: {SITE_BRAND.helplines.address} Office:{" "}
            {SITE_BRAND.helplines.office.join(", ")}. Principal:{" "}
            {SITE_BRAND.helplines.principal} (
            <a
              href={`mailto:${SITE_BRAND.helplines.principalEmail}`}
              className="text-[#0066cc] hover:underline"
            >
              {SITE_BRAND.helplines.principalEmail}
            </a>
            ). PRO: {SITE_BRAND.helplines.pro}. Administration:{" "}
            <a
              href={`mailto:${SITE_BRAND.helplines.infoEmail}`}
              className="text-[#0066cc] hover:underline"
            >
              {SITE_BRAND.helplines.infoEmail}
            </a>
            .
          </p>
        </div>

        {/* Band 2: Apple-style 5-Column Directory */}
        <div className="py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-b border-black/[0.14]">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] mb-2.5">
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
                        className="inline-flex items-start gap-1.5 text-left text-black/[0.72] hover:text-[#0066cc] hover:underline transition-colors"
                      >
                        <FileText className="h-3 w-3 shrink-0 mt-0.5 opacity-60" />
                        <span>{item.label}</span>
                      </button>
                    ) : item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-black/[0.72] hover:text-[#0066cc] hover:underline transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-50" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-black/[0.72] hover:text-[#0066cc] hover:underline transition-colors"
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

        {/* Band 3: Quick Contact & Social Strip */}
        <div className="py-3.5 border-b border-black/[0.14] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p>
            Admissions Helpline:{" "}
            <a
              href="tel:+918078925111"
              className="text-[#0066cc] font-medium hover:underline"
            >
              +91 8078 925 111
            </a>{" "}
            · NRI Helpline:{" "}
            <a
              href="tel:+918078925222"
              className="text-[#0066cc] font-medium hover:underline"
            >
              +91 8078 925 222
            </a>{" "}
            ·{" "}
            <Link
              href="/sjcet-palai-location"
              className="text-[#0066cc] hover:underline"
            >
              Campus Map & Directions
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {SITE_BRAND.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/[0.72] hover:text-[#0066cc] hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Band 4: Legal & Attribution */}
        <div className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-[11px] text-black/[0.52]">
          <p>
            © St. Joseph&apos;s College of Engineering &amp; Technology, Palai
            (Autonomous). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/documents" className="hover:underline">
              PDF &amp; Disclosures Vault
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/directory" className="hover:underline">
              Full Site Directory
            </Link>
            <span aria-hidden="true">|</span>
            <span>Choondacherry P.O, Palai, Kerala</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

