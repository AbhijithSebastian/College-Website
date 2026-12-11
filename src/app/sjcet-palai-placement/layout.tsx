import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Placements",
  description: "SJCET Palai Training and Placement Cell: recruiters, offers, placement records, higher studies and department-wise placement data.",
  path: "/sjcet-palai-placement",
});

export default function PlacementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
