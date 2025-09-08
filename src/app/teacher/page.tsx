import { FilePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TodoList } from "@/components/dashboard/todo-list";

export default function TeacherDashboard() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
      <div className="grid gap-6 lg:grid-cols-2">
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
              <Label htmlFor="hw-due-date">Due Date</Label>
              <Input id="hw-due-date" type="date" />
            </div>
            <Button>Upload Homework</Button>
          </CardContent>
        </Card>
        <TodoList storageKey="teacher-todos" />
      </div>
    </div>
  );
}
