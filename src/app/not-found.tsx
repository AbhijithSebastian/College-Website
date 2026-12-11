import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist on SJCET Palai.",
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="max-w-[720px] mx-auto px-5 sm:px-6 py-24 text-center">
        <p className="text-[13px] font-semibold tracking-widest uppercase text-[#0071e3] mb-3">
          404
        </p>
        <h1 className="text-[40px] sm:text-[56px] font-semibold tracking-tight text-[#1d1d1f] mb-4">
          Page not found
        </h1>
        <p className="text-[17px] text-black/60 mb-8">
          The page you are looking for may have moved or no longer exists. Use the menu above, or go back to the home page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0071e3] text-white font-medium hover:bg-[#0058b0] transition-colors"
        >
          Go to Home
        </Link>
      </section>
    </SiteShell>
  );
}