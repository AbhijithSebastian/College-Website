import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Science & Humanities",
  description: "Department of Science & Humanities at SJCET Palai: first-year mathematics, physics, chemistry and English.",
  path: "/shhome",
});
export default function ShHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.shhome} />;
}

