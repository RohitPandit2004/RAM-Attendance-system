
"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, HelpCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function EducationDepartmentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center justify-between border-b bg-background px-4 lg:px-6 gap-4 z-50">
        <div className="flex items-center gap-2">
          <Image
            src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png"
            alt="RAM Logo"
            width={32}
            height={32}
          />
          <h2 className="text-lg font-bold font-headline">R . A . M</h2>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </Button>
          <Button variant="ghost" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export to PDF
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <HelpCircle className="mr-2 h-4 w-4" />
            Instructions
          </Button>
          <Link href="/">
            <Button variant="outline" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 bg-muted/40 p-4 md:p-8">{children}</main>
    </div>
  );
}
