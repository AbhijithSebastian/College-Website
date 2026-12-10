import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = { title: "Master of Business Administration (MBA)" };
export default function MbaHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.mbahome} />;
}

