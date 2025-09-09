import { EducationDepartmentDashboardLayout } from "@/components/education-department/education-department-layout";
import { ReactNode } from "react";

export default function EducationDepartmentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <EducationDepartmentDashboardLayout>
      {children}
    </EducationDepartmentDashboardLayout>
  );
}
