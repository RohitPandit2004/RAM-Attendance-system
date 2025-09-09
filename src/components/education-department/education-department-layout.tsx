
"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function EducationDepartmentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  const handleDateChange = () => {
    setLastUpdated(new Date().toLocaleString());
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-teal-600 to-cyan-500 text-white flex flex-col fixed h-full">
        <div className="p-6">
          <h1 className="text-2xl font-bold">Govt Education</h1>
          <p className="text-sm">Dashboard</p>
          <p className="text-xs mt-1">Department Analytics</p>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-2">
          <a href="#school-profile" className="block p-2 rounded-md hover:bg-cyan-600">School Profile & Infrastructure</a>
          <a href="#student-info" className="block p-2 rounded-md hover:bg-cyan-600">Student Information</a>
          <a href="#attendance-performance" className="block p-2 rounded-md hover:bg-cyan-600">Attendance & Performance</a>
          <a href="#teacher-staff" className="block p-2 rounded-md hover:bg-cyan-600">Teacher & Staff</a>
          <a href="#finance-resources" className="block p-2 rounded-md hover:bg-cyan-600">Finance & Resources</a>
        </nav>
        <div className="p-4 border-t border-cyan-700 text-xs">
          <p>Last Updated:</p>
          <p>{lastUpdated}</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-64">
        <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Education Department Dashboard</h1>
              <p className="text-sm text-muted-foreground">Overview of schools, students, attendance, staff and finances</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10 w-64" />
              </div>
              <Input type="month" onChange={handleDateChange} />
              <Input type="month" onChange={handleDateChange} />
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
