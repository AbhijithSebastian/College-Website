import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Governing Body",
  description:
    "Members of the SJCET Palai Governing Body from academia, AICTE, DRDO, APJ Abdul Kalam Technological University and industry.",
};

export default function GoverningBodyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
