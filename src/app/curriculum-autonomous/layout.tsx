import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum & Syllabus (Autonomous)",
  description:
    "Regulations and syllabi for B.Tech, M.Tech, MBA, MCA, Integrated MCA, Honours, Minor and Ph.D. programmes under the 2024 autonomous scheme.",
};

export default function CurriculumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
