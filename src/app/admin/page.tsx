

"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

function StudentAttendance() {
  const [selectedClass, setSelectedClass] = useState("5");
  const [attendancePercentage, setAttendancePercentage] = useState(0);

  useEffect(() => {
    setAttendancePercentage(Math.floor(Math.random() * 21) + 80);
  }, [selectedClass]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Class-wise Attendance</CardTitle>
        <CardDescription>
          Select a class to view its attendance percentage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Class" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => (
              <SelectItem key={grade} value={String(grade)}>
                Class {grade}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div>
          <Label>Attendance for Class {selectedClass}</Label>
          <div className="flex items-center gap-4">
            <Progress value={attendancePercentage} className="w-[60%]" />
            <span className="font-bold text-lg text-primary">{attendancePercentage}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TeacherAttendance() {
    const [selectedTeacher, setSelectedTeacher] = useState("Mr. Smith");
    const [attendancePercentage, setAttendancePercentage] = useState(0);
  
    const teachers = ["Mr. Smith", "Ms. Jones", "Mr. Williams", "Mrs. Brown", "Dr. Davis"];
  
    useEffect(() => {
      setAttendancePercentage(Math.floor(Math.random() * 11) + 90); // Teachers have higher attendance
    }, [selectedTeacher]);
  
    return (
      <Card>
        <CardHeader>
          <CardTitle>Teacher-wise Attendance</CardTitle>
          <CardDescription>
            Select a teacher to view their attendance percentage.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Teacher" />
            </SelectTrigger>
            <SelectContent>
              {teachers.map((teacher) => (
                <SelectItem key={teacher} value={teacher}>
                  {teacher}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div>
            <Label>Attendance for {selectedTeacher}</Label>
            <div className="flex items-center gap-4">
              <Progress value={attendancePercentage} className="w-[60%]" />
              <span className="font-bold text-lg text-primary">{attendancePercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

function EventUploading() {
    const [date, setDate] = useState<Date>();

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload a New Event</CardTitle>
            <CardDescription>
              Fill in the details to add a new event to the calendar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Event Title</Label>
              <Input id="event-title" placeholder="e.g., Annual Sports Day" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-date">Event Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-description">Description</Label>
              <Textarea
                id="event-description"
                placeholder="Details about the event..."
              />
            </div>
            <Button>Add Event</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>No events scheduled.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

function NewStudent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Student</CardTitle>
      </CardHeader>
      <CardContent>
        <p>New student registration form will be shown here.</p>
      </CardContent>
    </Card>
  );
}

function NewTeacher() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Teacher</CardTitle>
      </CardHeader>
      <CardContent>
        <p>New teacher registration form will be shown here.</p>
      </CardContent>
    </Card>
  );
}

function ClassPerformance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Class Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Class performance metrics will be shown here.</p>
      </CardContent>
    </Card>
  );
}


export default function AdminDashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs defaultValue="student-attendance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 h-auto">
          <TabsTrigger value="student-attendance">Student Attendance</TabsTrigger>
          <TabsTrigger value="teacher-attendance">Teacher Attendance</TabsTrigger>
          <TabsTrigger value="event-uploading">Event Uploading</TabsTrigger>
          <TabsTrigger value="new-student">New Student</TabsTrigger>
          <TabsTrigger value="new-teacher">New Teacher</TabsTrigger>
          <TabsTrigger value="class-performance">Class Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="student-attendance">
          <StudentAttendance />
        </TabsContent>
        <TabsContent value="teacher-attendance">
          <TeacherAttendance />
        </TabsContent>
        <TabsContent value="event-uploading">
          <EventUploading />
        </TabsContent>
        <TabsContent value="new-student">
          <NewStudent />
        </TabsContent>
        <TabsContent value="new-teacher">
          <NewTeacher />
        </TabsContent>
        <TabsContent value="class-performance">
          <ClassPerformance />
        </TabsContent>
      </Tabs>
    </div>
  );
}
