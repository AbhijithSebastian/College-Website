import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Governing Body",
  description: "Members of the SJCET Palai Governing Body from academia, AICTE, DRDO, APJ Abdul Kalam Technological University and industry.",
  path: "/governing-body",
});

export default function GoverningBodyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
