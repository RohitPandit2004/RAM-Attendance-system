"use client";

import Link from "next/link";
import { HelpCircle, LogOut } from "lucide-react";
import Image from "next/image";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

function StudentProfile() {
  const student = {
    name: "Jane Doe",
    id: "12345",
    avatar: "https://picsum.photos/100/100",
    details: [
      { label: "Roll No", value: "101" },
      { label: "Age", value: "34" },
      { label: "Email", value: "jane.doe@example.com" },
      { label: "Address", value: "123 Learning Ln" },
      { label: "Contact", value: "(123) 456-7890" },
      { label: "Grade", value: "10th" },
      { label: "Subject", value: "Mathematics" },
      { label: "D.O.B", value: "01/01/1990" },
      { label: "Blood G", value: "O+" },
    ],
  };

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex-1 space-y-6 p-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Image
              src={student.avatar}
              alt={student.name}
              width={100}
              height={100}
              className="rounded-full border-4 border-sidebar-accent"
              data-ai-hint="profile picture"
            />
          </div>
          <div className="text-center bg-primary/20 p-4 rounded-lg w-full">
            <h2 className="text-xl font-bold text-primary-foreground">{student.name}</h2>
            <p className="text-sm text-primary-foreground/80">ID: {student.id}</p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          {student.details.map((detail) => (
            <div
              key={detail.label}
              className="flex justify-between"
            >
              <span className="font-semibold text-sidebar-foreground/80">{detail.label}:</span>
              <span className="truncate text-right">{detail.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 border-t border-sidebar-border flex items-center justify-between">
        <Avatar>
            <AvatarImage src={`https://i.pravatar.cc/40?u=student`} alt="student" />
            <AvatarFallback>N</AvatarFallback>
        </Avatar>
        <Link href="/">
            <Button variant="ghost" size="icon" className="text-sidebar-foreground/80 hover:text-sidebar-foreground">
                <LogOut className="h-5 w-5" />
            </Button>
        </Link>
      </div>
    </div>
  );
}

export function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-72 hidden md:block">
        <StudentProfile />
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-end border-b bg-background px-4 lg:px-6">
          <Button variant="ghost" size="sm" className="text-sm">
            <HelpCircle className="mr-2 h-4 w-4" />
            Instructions
          </Button>
        </header>
        <main className="flex-1 bg-muted/40">{children}</main>
      </div>
    </div>
  );
}
