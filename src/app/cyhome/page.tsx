import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "CSE (Cyber Security)" };
export default function CyHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.cyhome} />;
}

