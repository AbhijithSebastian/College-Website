import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "CSE (Artificial Intelligence)" };
export default function AiHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.aihome} />;
}

