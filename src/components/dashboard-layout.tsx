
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
  PanelLeft,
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
import Image from "next/image";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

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

function NavLinks({ links }: { links: NavLink[] }) {
    const pathname = usePathname();
    return (
        <nav className="flex flex-col gap-2 p-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                    variant={pathname === link.href ? "secondary" : "ghost"}
                    className="w-full justify-start"
                >
                    <link.icon className="mr-2 h-4 w-4" />
                    {link.label}
                </Button>
              </Link>
            ))}
        </nav>
    );
}


export function DashboardLayout({
  children,
  role,
}: {
  children: React.ReactNode;
  role: Role;
}) {
  const links = navLinks[role];
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
        <div className="flex min-h-screen w-full flex-col">
          <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 justify-between">
            <div className="flex items-center gap-2">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0 md:hidden"
                        >
                        <PanelLeft className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <div className="flex items-center gap-2 p-4 border-b">
                            <Image src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png" alt="RAM Logo" width={32} height={32} />
                            <h2 className="text-lg font-bold font-headline">R . A . M</h2>
                        </div>
                        <NavLinks links={links} />
                    </SheetContent>
                </Sheet>
                <div className="items-center gap-2 hidden md:flex">
                  <Image src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png" alt="RAM Logo" width={32} height={32} />
                  <h2 className="text-lg font-bold font-headline">R . A . M</h2>
                </div>
            </div>
            
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-sm">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Instructions
                </Button>
                <UserNav role={role} />
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-muted/40">
            {children}
          </main>
        </div>
      )
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <Image src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png" alt="RAM Logo" width={32} height={32} />
            <h2 className="text-lg font-bold font-headline">R . A . M</h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {links.map((link) => (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href}>
                  <SidebarMenuButton
                    isActive={usePathname() === link.href}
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
        <main className="flex-1 bg-muted/40 p-4 md:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
