import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Prospectus & Brochures",
  description: "Download the SJCET Palai prospectus and the B.Tech, Lateral Entry, Working Professionals, M.Tech, MBA, MCA and Integrated MCA brochures.",
  path: "/brochures",
});

export default function BrochuresLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
