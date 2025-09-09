
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  PanelLeft,
  LogOut,
  Settings,
} from "lucide-react";
import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { NavLink, Role } from "@/lib/types";
import { InstructionsDialog } from "./instructions-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";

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

function NavLinks({ links, role }: { links: NavLink[], role: Role }) {
  const pathname = usePathname();
  return (
    <nav className="grid items-start gap-2 text-sm font-medium">
      {links.map((link) => (
        <Link key={link.href} href={link.href}>
          <Button
            variant={pathname.startsWith(link.href) && (link.href !== `/${role}` || pathname === link.href) ? "secondary" : "ghost"}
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
  const isMobile = useIsMobile();
  const links = navLinks[role];

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
                <Image
                    src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png"
                    alt="RAM Logo"
                    width={32}
                    height={32}
                />
                <h2 className="text-lg font-bold font-headline">R . A . M</h2>
            </Link>
          </div>
          <div className="flex-1">
            <NavLinks links={links} role={role} />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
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
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="#"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                    <Image
                        src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png"
                        alt="RAM Logo"
                        width={32}
                        height={32}
                    />
                    <h2 className="text-lg font-bold font-headline">R . A . M</h2>
                </Link>
                <NavLinks links={links} role={role} />
              </nav>
            </SheetContent>
          </Sheet>

          <div className="w-full flex-1" />
            <InstructionsDialog role={role} />
          <UserNav role={role} />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
