"use client";

import React, { useEffect } from "react";
import { SiteShell } from "@/components/SiteShell";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SiteShell>
      <section className="max-w-[720px] mx-auto px-5 sm:px-6 py-24 text-center">
        <p className="text-[13px] font-semibold tracking-widest uppercase text-[#d63638] mb-3">
          Error
        </p>
        <h1 className="text-[40px] sm:text-[56px] font-semibold tracking-tight text-[#1d1d1f] mb-4">
          Something went wrong
        </h1>
        <p className="text-[17px] text-black/60 mb-8">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <button
          onClick={() => retry()}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0071e3] text-white font-medium hover:bg-[#0058b0] transition-colors"
        >
          Try again
        </button>
      </section>
    </SiteShell>
  );
}