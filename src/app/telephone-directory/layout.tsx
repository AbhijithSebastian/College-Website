import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Telephone Directory",
  description:
    "Phone numbers and extensions for SJCET Palai management, departments, hostels and administrative offices.",
};

export default function TelephoneDirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
