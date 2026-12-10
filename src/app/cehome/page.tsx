import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Civil Engineering" };
export default function CeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.cehome} />;
}

