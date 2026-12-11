"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { GOVERNING_BODY_MEMBERS } from "@/data/institutional";
import { usePdfViewer } from "@/components/PdfViewerContext";
import { FileText } from "lucide-react";

function GoverningBodyContent() {
  const { openDocument } = usePdfViewer();

  return (
    <>
      <PageHeader
        eyebrow="Autonomous Governance"
        title="Governing Body"
        subtitle="Distinguished leaders from academia, government, AICTE, DRDO, APJAKTU, and industry guiding SJCET Palai."
        breadcrumbs={[
          { label: "About", href: "/sjcet-overview" },
          { label: "Governing Body" },
        ]}
      >
        <button
          type="button"
          onClick={() =>
            openDocument({
              title: "Governing Body Notification (2024–25)",
              url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Notification-4-Governing-Body-2024_22-02-2025.pdf",
            })
          }
          className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-medium px-4 py-2 transition-colors"
        >
          <FileText className="h-4 w-4" />
          View Official Notification (PDF)
        </button>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12">
        <div className="divide-y divide-black/[0.08] border border-black/[0.08] rounded-2xl bg-white overflow-hidden">
          {GOVERNING_BODY_MEMBERS.map((member, index) => (
            <div
              key={member.name}
              className="p-5 sm:p-6 flex items-start gap-4 hover:bg-[#f5f5f7]/60 transition-colors"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-[12px] font-semibold text-[#1d1d1f] border border-black/[0.06]">
                {index + 1}
              </span>
              <div>
                <h2 className="text-[17px] font-semibold text-[#1d1d1f]">
                  {member.name}
                </h2>
                <p className="mt-1 text-[14px] text-black/70 leading-relaxed">
                  {member.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function GoverningBodyPage() {
  return (
    <SiteShell>
      <GoverningBodyContent />
    </SiteShell>
  );
}

