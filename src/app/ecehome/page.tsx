import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Electronics & Communication Engineering" };
export default function EceHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.ecehome} />;
}

