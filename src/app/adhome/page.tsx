import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "AI & Data Science",
  description: "Department of AI & Data Science at SJCET Palai: B.Tech programme, faculty, laboratories and projects.",
  path: "/adhome",
});
export default function AdHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.adhome} />;
}

