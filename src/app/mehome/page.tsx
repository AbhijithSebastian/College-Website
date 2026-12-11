import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Mechanical Engineering" };
export default function MeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mehome} />;
}

