
"use client";

import { FilePlus, ListTodo, Users, Upload, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TodoList } from "@/components/dashboard/todo-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function HomeworkUploader() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <FilePlus />
          Upload Homework
        </CardTitle>
        <CardDescription>Assign new homework to a class.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="hw-subject">Subject</Label>
          <Input id="hw-subject" placeholder="e.g., Mathematics" />
        </div>
        <div>
          <Label htmlFor="hw-assignment">Assignment</Label>
          <Textarea
            id="hw-assignment"
            placeholder="e.g., Chapter 5 exercises"
          />
        </div>
        <div>
          <Label htmlFor="hw-file">Attachment</Label>
          <Input id="hw-file" type="file" />
        </div>
        <div>
          <Label htmlFor="hw-due-date">Due Date</Label>
          <Input id="hw-due-date" type="date" />
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Homework
        </Button>
      </CardContent>
    </Card>
  );
}

function ClassAttendance() {
    const classes = Array.from({ length: 10 }, (_, i) => ({
      grade: `${i + 1}`,
      attendance: `${Math.floor(Math.random() * (99 - 85 + 1)) + 85}%`, // Random attendance between 85% and 99%
    }));
  
    return (
      <Card>
        <CardHeader>
          <CardTitle>Class Attendance</CardTitle>
          <CardDescription>
            Overall attendance records for all classes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Grade</TableHead>
                <TableHead>Attendance Rate</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classes.map((c) => (
                <TableRow key={c.grade}>
                  <TableCell>Grade {c.grade}</TableCell>
                  <TableCell>{c.attendance}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }

export default function TeacherDashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
      <Tabs defaultValue="homework" className="space-y-4">
        <TabsList>
          <TabsTrigger value="homework">
            <FilePlus className="mr-2 h-4 w-4" />
            Homework
          </TabsTrigger>
          <TabsTrigger value="tasks">
            <ListTodo className="mr-2 h-4 w-4" />
            My Tasks
          </TabsTrigger>
          <TabsTrigger value="attendance">
            <ClipboardCheck className="mr-2 h-4 w-4" />
            Class Attendance
          </TabsTrigger>
        </TabsList>
        <TabsContent value="homework">
          <HomeworkUploader />
        </TabsContent>
        <TabsContent value="tasks">
          <TodoList storageKey="teacher-todos" />
        </TabsContent>
        <TabsContent value="attendance">
          <ClassAttendance />
        </TabsContent>
      </Tabs>
    </div>
  );
}
