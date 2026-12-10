"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { PdfViewerProvider } from "./PdfViewerContext";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <PdfViewerProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#1d1d1f]">
        <SiteHeader />
        <main className={`flex-1 ${isHome ? "pt-0" : "pt-12 lg:pt-[84px]"}`}>
          {children}
        </main>
        <SiteFooter />
      </div>
    </PdfViewerProvider>
  );
}
