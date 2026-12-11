import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Electrical & Electronics Engineering" };
export default function EeeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.eeehome} />;
}

