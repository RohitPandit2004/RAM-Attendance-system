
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
  const students = [
    { id: "S001", name: "Alice Johnson", attendance: "95%" },
    { id: "S002", name: "Bob Williams", attendance: "88%" },
    { id: "S003", name: "Charlie Brown", attendance: "99%" },
    { id: "S004", name: "Diana Miller", attendance: "92%" },
    { id: "S005", name: "Ethan Hunt", attendance: "85%" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Class Attendance</CardTitle>
        <CardDescription>
          Attendance records for your primary class.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>{student.id}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.attendance}</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    View Records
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
