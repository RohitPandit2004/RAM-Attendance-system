
import type { LucideIcon } from "lucide-react";

export type Role = "student" | "teacher" | "admin" | "education-department";

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type School = {
    id: string;
    name: string;
    address: string;
    type: string;
    totalEnrolment: number;
    attendanceRate: number;
    graduationRate: number;
    teacherStudentRatio: string;
};
