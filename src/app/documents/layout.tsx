import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documents & PDFs",
  description:
    "Searchable archive of AICTE EOA reports, NBA and NAAC certificates, UGC autonomous orders, policies and examination circulars from SJCET Palai.",
};

export default function DocumentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
