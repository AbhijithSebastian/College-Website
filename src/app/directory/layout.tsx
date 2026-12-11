import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Site Directory",
  description: "One index of every SJCET Palai section, department, portal, examination service and statutory document.",
  path: "/directory",
});

export default function DirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
