import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Computer Science & Engineering",
  description: "Department of Computer Science & Engineering at SJCET Palai: B.Tech, M.Tech and Ph.D. programmes, faculty and labs.",
  path: "/csehome",
});
export default function CseHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.csehome} />;
}

