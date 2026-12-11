import { pageMetadata } from "@/lib/metadata";
import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = pageMetadata({
  title: "Electronics & Communication Engineering",
  description: "Department of Electronics & Communication Engineering at SJCET Palai: B.Tech, M.Tech and Ph.D. programmes.",
  path: "/ecehome",
});
export default function EceHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.ecehome} />;
}

