import { CalendarPlus, FilePlus } from "lucide-react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { eventsData, homeworkData } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";


export default function TeacherDashboard() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <CalendarPlus />
              Manage Events
            </CardTitle>
            <CardDescription>Create a new event for the school.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="event-title">Event Title</Label>
              <Input id="event-title" placeholder="e.g., Science Fair" />
            </div>
            <div>
              <Label htmlFor="event-date">Event Date</Label>
              <Input id="event-date" type="date" />
            </div>
            <div>
              <Label htmlFor="event-desc">Description</Label>
              <Textarea id="event-desc" placeholder="Details about the event" />
            </div>
            <Button>Create Event</Button>
          </CardContent>
        </Card>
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
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Current Events</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Event</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {eventsData.map((event) => (
                  <TableRow key={event.title}>
                    <TableCell>{event.date}</TableCell>
                    <TableCell>
                      <p className="font-medium">{event.title}</p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <TodoList storageKey="teacher-todos" />
      </div>
    </div>
  );
}
