import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Civil Engineering",
  description: "Department of Civil Engineering at SJCET Palai: programmes, faculty, laboratories and department news.",
  path: "/cehome",
});
export default function CeHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.cehome} />;
}

