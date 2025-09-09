
import type { LucideIcon } from "lucide-react";

export type Role = "student" | "teacher" | "admin" | "education-department";

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type CasteDataItem = { name: string; value: number; color: string };
type AcademicPerformanceDataItem = { grade: string; score: number };
type AttendanceDataItem = { month: string; present: number; absent: number };
type PassFailDataItem = { name: string; value: number; color: string };
type TeacherDataItem = { name: string; contact: string; attendance: number };
type FinanceDataItem = { name: string; value: number; color: string };
type CostBreakdownItem = { category: string; allocation: number; expenditure: number; status: 'Paid' | 'Pending' };

export type School = {
    id: string;
    name: string;
    address: string;
    type: string;
    district?: string; // made optional for backward compatibility
    totalEnrolment: number;
    // Detailed data (making optional for simplicity in this context)
    casteData?: CasteDataItem[];
    academicPerformanceData?: AcademicPerformanceDataItem[];
    attendanceData?: AttendanceDataItem[];
    passFailData?: PassFailDataItem[];
    teacherData?: TeacherDataItem[];
    financeData?: FinanceDataItem[];
    costBreakdown?: CostBreakdownItem[];
    teacherStudentRatio?: string;
    vacantPositions?: number;
};
