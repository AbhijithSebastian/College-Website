import React from "react";
import { DepartmentView } from "@/components/DepartmentView";
import { DEPARTMENT_DETAILS } from "@/data/departments";

export const metadata = {
  title: "Electronics & Computer Engineering",
  description:
    "B.Tech in Electronics & Computer Engineering at SJCET Palai: curriculum, faculty, laboratories and department news.",
};
export default function EsHomePage() {
  return <DepartmentView dept={DEPARTMENT_DETAILS.eshome} />;
}

