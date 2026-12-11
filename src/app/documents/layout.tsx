import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Documents & PDFs",
  description: "Searchable archive of AICTE EOA reports, NBA and NAAC certificates, UGC autonomous orders, policies and examination circulars from SJCET Palai.",
  path: "/documents",
});

export default function DocumentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
