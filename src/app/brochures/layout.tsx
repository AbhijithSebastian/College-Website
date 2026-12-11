import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prospectus & Brochures",
  description:
    "Download the SJCET Palai prospectus and the B.Tech, Lateral Entry, Working Professionals, M.Tech, MBA, MCA and Integrated MCA brochures.",
};

export default function BrochuresLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
