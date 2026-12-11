import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Curriculum & Syllabus (Autonomous)",
  description: "Regulations and syllabi for B.Tech, M.Tech, MBA, MCA, Integrated MCA, Honours, Minor and Ph.D. programmes under the 2024 autonomous scheme.",
  path: "/curriculum-autonomous",
});

export default function CurriculumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
