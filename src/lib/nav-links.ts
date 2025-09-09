
import {
    Book,
    Building,
    Calendar,
    ClipboardList,
    DollarSign,
    LayoutDashboard,
    Users,
    User,
    BarChart2,
  } from "lucide-react";
import type { NavLink } from "@/lib/types";

export const studentLinks: NavLink[] = [
    { href: "/student", label: "Dashboard", icon: LayoutDashboard },
    { href: "/student/attendance", label: "Attendance", icon: ClipboardList },
    { href: "/student/events", label: "Events", icon: Calendar },
    { href: "/student/homework", label: "Homework", icon: Book },
];

export const teacherLinks: NavLink[] = [
    { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
    { href: "/teacher/homework", label: "Upload Homework", icon: Book },
];

export const adminLinks: NavLink[] = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/attendance", label: "Manage Attendance", icon: ClipboardList },
    { href: "/admin/users", label: "Register Users", icon: Users },
    { href: "/admin/performance", label: "Performance", icon: BarChart2 },
];

export const educationDeptLinks: NavLink[] = [
    { href: "/education-department", label: "Dashboard", icon: LayoutDashboard },
    { href: "/education-department/schools", label: "School Profiles", icon: Building },
    { href: "/education-department/students", label: "Students", icon: Users },
    { href: "/education-department/staff", label: "Teachers & Staff", icon: User },
    { href: "/education-department/finance", label: "Finance", icon: DollarSign },
];
