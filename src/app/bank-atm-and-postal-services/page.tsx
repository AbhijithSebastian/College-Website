import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Banking, ATM & Postal Services",
  description: "South Indian Bank branch, SBI ATM and India Post service on the SJCET Palai campus.",
  path: "/bank-atm-and-postal-services",
});

export default function BankAtmPostalPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Amenities · Campus Services"
        title="Banking, ATM & Postal Services"
        subtitle="Full-service South Indian Bank branch, SBI ATM at St. Joseph's Block, and India Post dispatch right inside the campus."
        breadcrumbs={[{ label: "Amenities" }, { label: "Banking & Postal" }]}
      >
        <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/70 max-w-3xl">
          Students can open an account, withdraw cash and send post without
          leaving the campus: South Indian Bank runs a branch here, an SBI ATM
          works round the clock at St. Joseph&apos;s Block, and India Post serves
          PIN 686579.
        </p>
      </PageHeader>
      <section className="max-w-[1024px] mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 md:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
            On-Campus Bank Branch
          </p>
          <h2 className="text-[22px] font-semibold text-[#1d1d1f] mt-1">
            South Indian Bank — Choondacherry Branch
          </h2>
          <ul className="mt-4 space-y-1.5 text-[14px] text-black/75">
            <li>
              <strong>Branch Manager:</strong> Mr. Rogin C. Kurian
            </li>
            <li>
              <strong>IFSC Code:</strong> SIBL0000708 · PIN: 686579
            </li>
            <li>
              <strong>Phone:</strong> 04822-239409
            </li>
            <li>
              <strong>Hours:</strong> Mon–Fri 9:30 AM – 3:30 PM · Sat 9:30 AM –
              12:30 PM (Closed 2nd &amp; 4th Sat)
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-4">
          <div>
            <h3 className="text-[17px] font-semibold text-[#1d1d1f]">
              SBI ATM Facility
            </h3>
            <p className="text-[13.5px] text-black/70 mt-1">
              24×7 SBI ATM located at St. Joseph&apos;s Block.
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.08]">
            <h3 className="text-[17px] font-semibold text-[#1d1d1f]">
              India Post Services
            </h3>
            <p className="text-[13.5px] text-black/70 mt-1">
              PIN 686579 · Parcel Service, Speed Post, and Mail Delivery.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

