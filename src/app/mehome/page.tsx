import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "Mechanical Engineering",
  description:
    "Department of Mechanical Engineering at SJCET Palai: B.Tech, M.Tech and Ph.D. programmes, faculty and labs.",
};
export default function MeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mehome} />;
}

