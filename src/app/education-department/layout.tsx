import { EducationDepartmentDashboardLayout } from "@/components/education-department/education-department-layout";

export default function EducationDepartmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EducationDepartmentDashboardLayout>
      {children}
    </EducationDepartmentDashboardLayout>
  );
}
