
"use client";

import { FilePlus, ListTodo, Users, Upload, ClipboardCheck, Calendar, Trash2 } from "lucide-react";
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
import { useState, useEffect } from "react";
import { eventsData } from "@/lib/placeholder-data";
import { format } from "date-fns";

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

function EventsList() {
  const [events, setEvents] = useState<typeof eventsData>([]);
  const storageKey = "teacher-events";

  useEffect(() => {
    try {
      const storedEventsRaw = localStorage.getItem(storageKey);
      const storedEvents = storedEventsRaw ? JSON.parse(storedEventsRaw) : null;

      if (storedEvents) {
         // Filter default events to exclude any that have been deleted and stored.
         const deletedEventIds = new Set(storedEvents.map((e: { id: number; deleted?: boolean }) => e.deleted ? e.id : null).filter(Boolean));
         const mergedEvents = eventsData.filter(event => !deletedEventIds.has(event.id));
         setEvents(mergedEvents);
      } else {
        // Initialize with default data if nothing is in localStorage
        setEvents(eventsData);
      }
    } catch (error) {
      console.error("Failed to parse events from localStorage", error);
      // If parsing fails, reset to default
      setEvents(eventsData);
    }
  }, []);

  const handleDelete = (id: number) => {
    const updatedEvents = events.filter(event => event.id !== id);
    setEvents(updatedEvents);

    try {
        const storedEventsRaw = localStorage.getItem(storageKey);
        const storedEvents = storedEventsRaw ? JSON.parse(storedEventsRaw) : [];
        const updatedStoredEvents = [...storedEvents.filter((e: {id: number}) => e.id !== id), {id, deleted: true}];
        localStorage.setItem(storageKey, JSON.stringify(updatedStoredEvents));
    } catch (error) {
        console.error("Failed to save deleted event to localStorage", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {events.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No upcoming events.</p>
        ) : (
            events.map((event) => (
              <div key={event.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 border-b">
                <div className="text-center w-12 flex-shrink-0">
                  <p className="text-sm font-medium text-muted-foreground">{format(new Date(event.date), "MMM")}</p>
                  <p className="text-2xl font-bold">{format(new Date(event.date), "dd")}</p>
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => handleDelete(event.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
        )}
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
          <TabsTrigger value="events">
            <Calendar className="mr-2 h-4 w-4" />
            Events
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
        <TabsContent value="events">
          <EventsList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
