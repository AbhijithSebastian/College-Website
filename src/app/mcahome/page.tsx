import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Computer Applications (MCA)",
  description: "Department of Computer Applications at SJCET Palai: MCA, Integrated MCA and Ph.D. programmes, faculty and labs.",
  path: "/mcahome",
});
export default function McaHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mcahome} />;
}

