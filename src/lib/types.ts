
import type { LucideIcon } from "lucide-react";

export type Role = "student" | "teacher" | "admin" | "education-department";

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};
