import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Mechanical Engineering",
  description: "Department of Mechanical Engineering at SJCET Palai: B.Tech, M.Tech and Ph.D. programmes, faculty and labs.",
  path: "/mehome",
});
export default function MeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mehome} />;
}

