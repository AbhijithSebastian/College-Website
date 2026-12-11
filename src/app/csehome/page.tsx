import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Computer Science & Engineering" };
export default function CseHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.csehome} />;
}

