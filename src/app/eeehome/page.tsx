import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "Electrical & Electronics Engineering",
  description:
    "Department of Electrical & Electronics Engineering at SJCET Palai: B.Tech and Ph.D. programmes, faculty and labs.",
};
export default function EeeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.eeehome} />;
}

