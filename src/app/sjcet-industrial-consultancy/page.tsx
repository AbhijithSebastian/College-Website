import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Industrial Consultancy",
  description: "St. Joseph's Centre for Industrial Consultancy at SJCET Palai offers testing, design and engineering consultancy services to industry and the public.",
  path: "/sjcet-industrial-consultancy",
});

const DEPARTMENTS = [
  {
    name: "Civil Engineering",
    coordinator: "Mr. Manish Jose, M.Tech.",
    phone: "+91 94477 64273",
    facilities: [
      "Universal Testing Machine — 400 kN",
      "Total Station",
      "NDT equipment",
      "CAD software — AutoCAD, STAAD Pro., SAP2000",
    ],
    services: [
      "Area measurement and setting out using Total Station",
      "Architectural plan and structural design of houses and buildings",
      "Estimation and costing",
      "Repair, rehabilitation and extension of existing buildings",
      "Basic tests for cement, concrete, aggregates, steel, bitumen, soil and water",
    ],
  },
  {
    name: "Computer Science & Engineering",
    coordinator: "Mr. Bino Thomas, M.Tech. · Mr. Alex Jose, MCA",
    phone: "9447383034 · 9605024999",
    facilities: [],
    services: [
      "Software development",
      "Website development",
      "Content management systems development",
      "Computer network design and implementation",
      "Web server hosting",
      "CCTV system design and implementation",
      "Biometric access control system design and implementation",
    ],
  },
  {
    name: "Electronics & Communication",
    coordinator: "Dr. Tomson Devis, M.Tech., Ph.D.",
    phone: "9446126652",
    facilities: [],
    services: [
      "Service and maintenance of lab equipment — CRO, function generator, DSO, trainer kits",
      "Service and maintenance of household products — TVs, DVD players, music systems",
      "Architecture for office and personal digital security and privacy",
      "Solutions architecture for computing facilities and networking",
    ],
  },
  {
    name: "Electrical Engineering",
    coordinator: "Mr. Dawn S. Kurian, M.Tech.",
    phone: "9946034727",
    facilities: [],
    services: [
      "Electrification design for commercial buildings, houses, schools, churches and high-rise buildings",
      "Power factor improvement and power quality analysis for industries",
      "Design of lightning protection schemes for buildings",
      "Energy audit for industries",
    ],
  },
  {
    name: "Mechanical Engineering",
    coordinator: "Mr. Tom Zacharias, M.Tech.",
    phone: "9895646290",
    facilities: [
      "CNC turning centre — LMW smart turn",
      "CMM — Mitutoyo, 40 × 40 × 30 cm",
      "Machine shop — lathes and milling machines",
      "CAD — Solid Edge, CATIA",
    ],
    services: ["Design of equipment and machine components"],
  },
];

export default function IndustrialConsultancyPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Industry Services"
        title="Industrial Consultancy"
        subtitle="St. Joseph's Centre for Industrial Consultancy is the official technical wing of the college. It offers consultancy services in many fields of engineering practice."
        breadcrumbs={[
          { label: "Campus Life" },
          { label: "Industrial Consultancy" },
        ]}
      />

      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 space-y-12">
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-3">
            About the Centre
          </h2>
          <p className="text-[14.5px] text-black/75 leading-[1.7]">
            The centre was incorporated in 2018. The Principal heads it, and the
            consultants are qualified, experienced faculty members of the
            college. The centre works with industry and the public on testing,
            design and engineering problems.
          </p>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                Centre Coordinator
              </p>
              <p className="text-[#1d1d1f] font-medium mt-0.5">
                Rev. Fr. Thomas Njavallil, BSc (Engg.)
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                Lab Manager
              </p>
              <p className="text-[#1d1d1f] font-medium mt-0.5">
                +91 94476 94582
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[26px] font-semibold text-[#1d1d1f] mb-4">
            Facilities and Services
          </h2>
          <div className="space-y-4">
            {DEPARTMENTS.map((d) => (
              <div
                key={d.name}
                className="rounded-2xl border border-black/[0.08] bg-white p-6"
              >
                <h3 className="text-[19px] font-semibold text-[#1d1d1f]">
                  {d.name}
                </h3>
                <p className="mt-1 text-[13px] text-black/65">
                  Coordinator: {d.coordinator} · Phone: {d.phone}
                </p>

                {d.facilities.length > 0 && (
                  <>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      Facilities
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-[13.5px] text-black/75 list-disc pl-5">
                      {d.facilities.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </>
                )}

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  Services
                </p>
                <ul className="mt-1.5 space-y-1.5 text-[13.5px] text-black/75 list-disc pl-5">
                  {d.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6">
          <h2 className="text-[19px] font-semibold text-[#1d1d1f] mb-2">
            Enquiries
          </h2>
          <p className="text-[14px] text-black/70">
            Call the lab manager on +91 94476 94582, or write to{" "}
            <a
              href="mailto:info@sjcetpalai.ac.in"
              className="text-[#0066cc] hover:underline"
            >
              info@sjcetpalai.ac.in
            </a>
            .
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
