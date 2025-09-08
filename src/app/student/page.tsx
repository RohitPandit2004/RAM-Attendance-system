
"use client";

import { BarChart, Book, Calendar, CheckCircle, Percent } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TodoList } from "@/components/dashboard/todo-list";
import { BarChart as BarChartComponent } from "@/components/ui/bar-chart";
import type { ChartConfig } from "@/components/ui/chart";
import {
  attendanceData,
  eventsData,
  homeworkData,
} from "@/lib/placeholder-data";

const chartConfig = {
  present: {
    label: "Present",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function StudentDashboard() {
  const overallAttendance =
    attendanceData.reduce((acc, month) => acc + month.present, 0) /
    attendanceData.reduce((acc, month) => acc + month.total, 0);

  const assignmentsCompleted =
    homeworkData.filter((hw) => hw.submitted).length / homeworkData.length;

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Overall Attendance
            </CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(overallAttendance * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Based on the last 6 months
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Events
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventsData.length}</div>
            <p className="text-xs text-muted-foreground">
              Science Fair is next
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Assignments Due
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(assignmentsCompleted * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {homeworkData.filter((hw) => !hw.submitted).length} pending
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Monthly Attendance
            </CardTitle>
            <CardDescription>
              Your attendance percentage for the last 6 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChartComponent
              data={attendanceData.map((d) => ({
                name: d.month,
                present: (d.present / d.total) * 100,
              }))}
              chartConfig={chartConfig}
              layout="vertical"
              className="h-64"
            />
          </CardContent>
        </Card>
        <TodoList storageKey="student-todos" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upcoming Events</CardTitle>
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
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Homework Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {homeworkData.map((hw) => (
                  <TableRow key={hw.assignment}>
                    <TableCell>{hw.subject}</TableCell>
                    <TableCell>{hw.assignment}</TableCell>
                    <TableCell>{hw.dueDate}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={hw.submitted ? "default" : "secondary"}
                        className={hw.submitted ? "bg-green-500/20 text-green-700 border-green-500/30" : ""}
                      >
                        {hw.submitted ? "Submitted" : "Pending"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
