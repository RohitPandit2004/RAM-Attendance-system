import { DashboardLayout } from "@/components/dashboard-layout";

export default function EducationDepartmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout role="education-department">{children}</DashboardLayout>
  );
}
