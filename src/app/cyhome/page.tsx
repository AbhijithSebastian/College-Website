import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "CSE (Cyber Security)",
  description:
    "B.Tech in CSE (Cyber Security) at SJCET Palai: curriculum, faculty, laboratories and department news.",
};
export default function CyHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.cyhome} />;
}

