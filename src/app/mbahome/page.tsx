import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "Master of Business Administration (MBA)",
  description:
    "School of Management at SJCET Palai: MBA programme, specialisations, faculty and department news.",
};
export default function MbaHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mbahome} />;
}

