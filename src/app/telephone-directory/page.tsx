"use client";

import React, { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { TELEPHONE_DIRECTORY } from "@/data/campus-amenities";
import { Search, Phone } from "lucide-react";

function DirectoryTableContent() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const matches = (text: string) => !q || text.toLowerCase().includes(q);

  return (
    <>
      <PageHeader
        eyebrow="Campus Contacts"
        title="Telephone Directory"
        subtitle={TELEPHONE_DIRECTORY.verificationNotice}
        breadcrumbs={[
          { label: "About", href: "/sjcet-overview" },
          { label: "Telephone Directory" },
        ]}
      >
        <div className="max-w-md relative">
          <Search className="h-4 w-4 text-black/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, department, hostel, or extension..."
            className="w-full rounded-full bg-white border border-black/[0.12] pl-11 pr-4 py-2.5 text-[14px] focus:outline-none focus:border-[#0071e3]"
          />
        </div>
      </PageHeader>

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-10">
        {/* Management */}
        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Management &amp; Leadership
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TELEPHONE_DIRECTORY.management
              .filter((m) => matches(`${m.name} ${m.role} ${m.phone}`))
              .map((m) => (
                <div
                  key={m.name}
                  className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      {m.role}
                    </p>
                    <p className="text-[15px] font-semibold text-[#1d1d1f]">
                      {m.name}
                    </p>
                  </div>
                  <span className="text-[13px] font-medium text-black/75 text-right">
                    {m.phone}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Heads of Departments */}
        <div>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-4">
            Heads of Departments
          </h2>
          <div className="border border-black/[0.08] rounded-2xl overflow-hidden bg-white">
            <div className="grid grid-cols-12 bg-[#f5f5f7] px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-black/55">
              <span className="col-span-4">HoD</span>
              <span className="col-span-4">Department</span>
              <span className="col-span-2">Intercom</span>
              <span className="col-span-2 text-right">Direct</span>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {TELEPHONE_DIRECTORY.hods
                .filter((h) =>
                  matches(`${h.name} ${h.dept} ${h.intercom} ${h.phone}`)
                )
                .map((h) => (
                  <div
                    key={h.dept}
                    className="grid grid-cols-12 px-4 py-3 text-[13.5px] items-center"
                  >
                    <span className="col-span-4 font-semibold text-[#1d1d1f]">
                      {h.name}
                    </span>
                    <span className="col-span-4 text-black/70">{h.dept}</span>
                    <span className="col-span-2 font-mono text-[12.5px] text-[#0066cc]">
                      Ext. {h.intercom}
                    </span>
                    <span className="col-span-2 text-right text-black/80">
                      {h.phone}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Administration, Extensions & Hostels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
            <h3 className="text-[18px] font-semibold text-[#1d1d1f] mb-4">
              Administration &amp; Officers
            </h3>
            <div className="space-y-3">
              {TELEPHONE_DIRECTORY.administration
                .filter((a) => matches(`${a.name} ${a.role} ${a.phone}`))
                .map((a) => (
                  <div key={a.name} className="border-b border-black/[0.06] pb-2.5 last:border-b-0">
                    <p className="text-[14px] font-semibold text-[#1d1d1f]">
                      {a.name}{" "}
                      <span className="font-normal text-black/55">
                        — {a.role}
                      </span>
                    </p>
                    <p className="text-[13px] text-[#0066cc] mt-0.5">{a.phone}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
              <h3 className="text-[18px] font-semibold text-[#1d1d1f] mb-4">
                Campus Extensions
              </h3>
              <div className="space-y-2">
                {TELEPHONE_DIRECTORY.extensions
                  .filter((e) => matches(`${e.label} ${e.phone}`))
                  .map((e) => (
                    <div
                      key={e.label}
                      className="flex items-center justify-between text-[13.5px] py-1 border-b border-black/[0.05] last:border-b-0"
                    >
                      <span className="text-black/75">{e.label}</span>
                      <span className="font-medium text-[#1d1d1f]">
                        {e.phone}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
              <h3 className="text-[18px] font-semibold text-[#1d1d1f] mb-4">
                Hostel Offices
              </h3>
              <div className="space-y-2">
                {TELEPHONE_DIRECTORY.hostels
                  .filter((h) => matches(`${h.name} ${h.phone}`))
                  .map((h) => (
                    <div
                      key={h.name}
                      className="flex items-center justify-between text-[13.5px] py-1"
                    >
                      <span className="font-medium text-[#1d1d1f]">{h.name}</span>
                      <a
                        href={`tel:${h.phone}`}
                        className="inline-flex items-center gap-1 text-[#0066cc] hover:underline"
                      >
                        <Phone className="h-3 w-3" /> {h.phone}
                      </a>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function TelephoneDirectoryPage() {
  return (
    <SiteShell>
      <DirectoryTableContent />
    </SiteShell>
  );
}

