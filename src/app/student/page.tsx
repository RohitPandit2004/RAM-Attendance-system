
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { RadialChart } from "@/components/ui/radial-chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { eventsData, homeworkData } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useState, useEffect } from "react";
import { TodoList } from "@/components/dashboard/todo-list";

function EventsList() {
  const [events, setEvents] = useState<typeof eventsData>([]);
  const storageKey = "student-events";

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

function HomeworkList() {
    return (
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Homework Assignments</h2>
        <p className="text-muted-foreground mb-4">
          Here are your current assignments.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeworkData.map((hw, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{hw.title}</CardTitle>
                <CardDescription>{hw.subject}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  {hw.description}
                </p>
              </CardContent>
              <CardFooter className="flex flex-col items-stretch gap-2">
                <Button variant="secondary">
                    <BookOpen className="mr-2 h-4 w-4" />
                    View Homework
                </Button>
                <Button variant="outline">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get AI Help
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }


export default function StudentDashboard() {
  const attendance = {
    theory: 85,
    activity: 92,
    total: 88,
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs defaultValue="attendance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="tasks">My Tasks</TabsTrigger>
        </TabsList>
        <TabsContent value="attendance" className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Attendance Overview
          </h2>
          <p className="text-muted-foreground">
            Your attendance summary for this semester.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Theory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <RadialChart
                    percentage={attendance.theory}
                    chartConfig={{
                      value: { color: "hsl(var(--secondary))" },
                    }}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <RadialChart
                    percentage={attendance.activity}
                    chartConfig={{
                      value: { color: "hsl(var(--accent))" },
                    }}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <RadialChart
                    percentage={attendance.total}
                    chartConfig={{
                      value: { color: "hsl(var(--primary))" },
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="events">
          <EventsList />
        </TabsContent>
        <TabsContent value="homework">
            <HomeworkList />
        </TabsContent>
        <TabsContent value="tasks">
            <TodoList storageKey="student-tasks" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
