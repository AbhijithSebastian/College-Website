import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Computer Applications (MCA)" };
export default function McaHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mcahome} />;
}

