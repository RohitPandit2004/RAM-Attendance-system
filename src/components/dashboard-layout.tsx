
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Book,
  Building,
  Calendar,
  ClipboardList,
  Home,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Users,
  BarChart,
  DollarSign,
  BarChart2,
  HelpCircle,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import type { NavLink, Role } from "@/lib/types";
import { Button } from "./ui/button";

const studentLinks: NavLink[] = [
  { href: "/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/attendance", label: "Attendance", icon: ClipboardList },
  { href: "/student/events", label: "Events", icon: Calendar },
  { href: "/student/homework", label: "Homework", icon: Book },
];

const teacherLinks: NavLink[] = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/homework", label: "Upload Homework", icon: Book },
];

const adminLinks: NavLink[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/attendance", label: "Manage Attendance", icon: ClipboardList },
  { href: "/admin/users", label: "Register Users", icon: Users },
  { href: "/admin/performance", label: "Performance", icon: BarChart2 },
];

const educationDeptLinks: NavLink[] = [
  { href: "/education-department", label: "Dashboard", icon: LayoutDashboard },
  { href: "/education-department/schools", label: "School Profiles", icon: Building },
  { href: "/education-department/students", label: "Students", icon: Users },
  { href: "/education-department/staff", label: "Teachers & Staff", icon: User },
  { href: "/education-department/finance", label: "Finance", icon: DollarSign },
];

const navLinks: Record<Role, NavLink[]> = {
  student: studentLinks,
  teacher: teacherLinks,
  admin: adminLinks,
  "education-department": educationDeptLinks,
};

function UserNav({ role }: { role: Role }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={`https://i.pravatar.cc/40?u=${role}`} alt={role} />
            <AvatarFallback>{role.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none capitalize">{role}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {role}@ram.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DashboardLayout({
  children,
  role,
}: {
  children: React.ReactNode;
  role: Role;
}) {
  const pathname = usePathname();
  const links = navLinks[role];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              className="size-6 text-primary"
            >
              <path
                fill="currentColor"
                d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m38.54 116.8-56 32a8 8 0 0 1-8-13.6L144.39 128l-41.85-23.2a8 8 0 1 1 8-13.6l56 32a8 8 0 0 1 0 13.6"
              />
            </svg>
            <h2 className="text-lg font-bold font-headline">R . A . M</h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {links.map((link) => (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href}>
                  <SidebarMenuButton
                    isActive={pathname === link.href}
                    tooltip={link.label}
                  >
                    <link.icon />
                    <span>{link.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-end border-b bg-background px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-sm">
                <HelpCircle className="h-4 w-4 mr-2" />
                Instructions
            </Button>
            <UserNav role={role} />
          </div>
        </header>
        <main className="flex-1 bg-muted/40">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
