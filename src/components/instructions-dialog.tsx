
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";
import { Role } from "@/lib/types";
import { ScrollArea } from "./ui/scroll-area";

export function InstructionsDialog({ role }: { role: Role }) {
  const instructions = {
    admin: (
      <>
        <p className="mb-2">As an <strong>Admin</strong>, you can manage the school's operations:</p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li><strong>Student/Teacher Attendance:</strong> Monitor attendance records for students and teachers by selecting a class or teacher.</li>
          <li><strong>Event Uploading:</strong> Add and manage upcoming school events in the calendar. Fill in the form and click 'Add Event'.</li>
          <li><strong>New Student/Teacher:</strong> Register new students and teachers by filling out their respective forms.</li>
          <li><strong>Class Performance:</strong> View and compare academic performance and attendance for each class.</li>
        </ul>
      </>
    ),
    student: (
      <>
        <p className="mb-2">As a <strong>Student</strong>, you can track your academic progress:</p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li><strong>Attendance:</strong> View your theory, activity, and total attendance percentages.</li>
          <li><strong>Events:</strong> See a list of upcoming school events.</li>
          <li><strong>Homework:</strong> Check your assigned homework and get AI help if you need it.</li>
          <li><strong>My Tasks:</strong> Use the to-do list to manage your personal tasks and assignments.</li>
        </ul>
      </>
    ),
    teacher: (
      <>
        <p className="mb-2">As a <strong>Teacher</strong>, you can manage your classroom activities:</p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li><strong>Homework:</strong> Upload new homework assignments for your students.</li>
          <li><strong>My Tasks:</strong> Keep track of your personal to-do items, like grading papers or preparing lessons.</li>
          <li><strong>Class Attendance:</strong> View attendance records for all your classes.</li>
          <li><strong>Events:</strong> Stay informed about upcoming school events.</li>
        </ul>
      </>
    ),
    "education-department": (
      <>
        <p className="mb-2">As a member of the <strong>Education Department</strong>, you can oversee all schools:</p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li><strong>Select a School:</strong> Use the dropdown menus to filter and select a school.</li>
          <li><strong>Generate Dashboard:</strong> Click this button to load the detailed report for the selected school.</li>
          <li><strong>KPIs:</strong> View high-level metrics like total schools, enrolment, and attendance at the top.</li>
          <li><strong>AI Summary:</strong> Get a quick, AI-generated summary of the selected school's student data.</li>
          <li><strong>Charts & Tables:</strong> Analyze detailed data on demographics, academic performance, attendance, staff, and finances.</li>
          <li><strong>Export:</strong> Download the detailed school report as a PDF or CSV file using the export buttons.</li>
        </ul>
      </>
    ),
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-sm">
          <HelpCircle className="mr-2 h-4 w-4" />
          Instructions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>How to Use This Dashboard</DialogTitle>
          <DialogDescription>
            Here’s a quick guide to the features available to you.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] p-4">
          <div className="space-y-4">
            {instructions[role]}
          </div>
        </ScrollArea>
        <DialogClose asChild>
          <Button type="button" variant="secondary" className="mt-4">
            Close
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
