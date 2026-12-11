import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "AI & Data Science",
  description:
    "Department of AI & Data Science at SJCET Palai: B.Tech programme, faculty, laboratories and projects.",
};
export default function AdHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.adhome} />;
}

