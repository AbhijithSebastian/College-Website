import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Site Directory",
  description:
    "One index of every SJCET Palai section, department, portal, examination service and statutory document.",
};

export default function DirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
