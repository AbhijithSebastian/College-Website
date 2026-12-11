import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Telephone Directory",
  description: "Phone numbers and extensions for SJCET Palai management, departments, hostels and administrative offices.",
  path: "/telephone-directory",
});

export default function TelephoneDirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
