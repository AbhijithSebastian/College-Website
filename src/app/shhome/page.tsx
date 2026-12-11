import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "Science & Humanities",
  description:
    "Department of Science & Humanities at SJCET Palai: first-year mathematics, physics, chemistry and English.",
};
export default function ShHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.shhome} />;
}

