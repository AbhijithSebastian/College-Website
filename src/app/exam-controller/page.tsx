import { pageMetadata } from "@/lib/metadata";
import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { EXAM_CELL_DATA } from "@/data/academics-exams";
import { Mail, ChevronRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "Controller of Examinations",
  description: "Controller of Examinations at SJCET Palai: examination schedules, valuation, results and certificate verification.",
  path: "/exam-controller",
});

export default function ExamControllerPage() {
  return (
    <SiteShell>
      <PageHeader
        dark
        eyebrow="Autonomous Examination Cell"
        title="Controller of Examinations"
        subtitle="Overseeing autonomous examination schedules, valuation, result publication, and certificate verification."
        breadcrumbs={[{ label: "Exams" }, { label: "Controller of Examinations" }]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAM_CELL_DATA.officers.map((o) => (
            <div
              key={o.name}
              className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                {o.role}
              </p>
              <h2 className="text-[19px] font-semibold text-[#1d1d1f] mt-1">
                {o.name}
              </h2>
              <a
                href={`mailto:${o.email}`}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[#0066cc] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" /> {o.email}
              </a>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Exam Calendar", href: "/exam-calendar" },
            { label: "Exam Notifications", href: "/exams" },
            { label: "Series Exam", href: "/series-exam" },
            { label: "End Sem Timetable", href: "/exam-timetable" },
            { label: "Results", href: "/results" },
            { label: "Instructions", href: "/instructions" },
            { label: "Exam Forms", href: "/forms" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl bg-[#f5f5f7] hover:bg-[#ebebef] border border-black/[0.06] px-4 py-3 flex items-center justify-between text-[13.5px] font-medium text-[#1d1d1f]"
            >
              <span>{link.label}</span>
              <ChevronRight className="h-4 w-4 text-black/40" />
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

