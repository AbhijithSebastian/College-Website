import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placements",
  description:
    "SJCET Palai Training and Placement Cell: recruiters, offers, placement records, higher studies and department-wise placement data.",
};

export default function PlacementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
