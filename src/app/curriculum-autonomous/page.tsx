"use client";

import React, { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { DocCardsGrid } from "@/components/DocCardsGrid";
import { AUTONOMOUS_CURRICULUM_GROUPS } from "@/data/academics-exams";

function CurriculumContent() {
  const [selectedGroup, setSelectedGroup] = useState(
    AUTONOMOUS_CURRICULUM_GROUPS[0].group
  );

  const active =
    AUTONOMOUS_CURRICULUM_GROUPS.find((g) => g.group === selectedGroup) ??
    AUTONOMOUS_CURRICULUM_GROUPS[0];

  return (
    <>
      <PageHeader
        eyebrow="Academics · 2024 Autonomous Scheme"
        title="Regulation, Curriculum & Syllabus"
        subtitle="Complete B.Tech, M.Tech, MBA, MCA, Integrated MCA, Working Professionals, Minor, Honours, and Ph.D. regulations and syllabi."
        breadcrumbs={[
          { label: "Academics" },
          { label: "Autonomous Curriculum & Syllabus" },
        ]}
      />
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-8">
        <div className="flex flex-wrap gap-2">
          {AUTONOMOUS_CURRICULUM_GROUPS.map((g) => (
            <button
              key={g.group}
              type="button"
              onClick={() => setSelectedGroup(g.group)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                selectedGroup === g.group
                  ? "bg-[#1d1d1f] text-white"
                  : "bg-[#f5f5f7] text-[#1d1d1f]/75 hover:bg-[#ebebef]"
              }`}
            >
              {g.group}
            </button>
          ))}
        </div>

        <DocCardsGrid docs={active.items} />
      </section>
    </>
  );
}

export default function CurriculumAutonomousPage() {
  return (
    <SiteShell>
      <CurriculumContent />
    </SiteShell>
  );
}

