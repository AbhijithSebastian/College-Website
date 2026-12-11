import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "CSE (Artificial Intelligence)",
  description: "B.Tech in CSE (Artificial Intelligence) at SJCET Palai: curriculum, faculty, laboratories and department news.",
  path: "/aihome",
});
export default function AiHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.aihome} />;
}

