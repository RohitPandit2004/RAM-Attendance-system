"use client";

import { BarChart as BarChartComponent } from "@/components/ui/bar-chart";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataVizSuggester } from "@/components/dashboard/data-viz-suggester";
import { overallPerformanceData, userRegistrations } from "@/lib/placeholder-data";
import type { ChartConfig } from "@/components/ui/chart";
import { UserPlus } from "lucide-react";

const performanceChartConfig = {
  attendance: { label: "Attendance (%)", color: "hsl(var(--primary))" },
  grades: { label: "Avg. Grades", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

const registrationChartConfig = {
    'new': { label: "New Users", color: "hsl(var(--primary))" },
} satisfies ChartConfig

export default function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quarterly Performance</CardTitle>
            <CardDescription>
              Overall attendance and average grades per quarter.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChartComponent
              data={overallPerformanceData}
              chartConfig={performanceChartConfig}
              className="h-64"
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>User Registrations</CardTitle>
            <CardDescription>
              New user registrations this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChartComponent
              data={userRegistrations}
              chartConfig={registrationChartConfig}
              layout="vertical"
              className="h-64"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <UserPlus />
              Register New User
            </CardTitle>
            <CardDescription>Add a new student or teacher to the system.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" />
                </div>
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john.doe@example.com" />
                </div>
            </div>
            <div>
              <Label htmlFor="role">Role</Label>
              <Select name="role">
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>Register User</Button>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Manage Attendance</CardTitle>
                <CardDescription>View and edit attendance records.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Class</TableHead>
                            <TableHead>Rate</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Grade 10A</TableCell>
                            <TableCell>95%</TableCell>
                            <TableCell><Button variant="outline" size="sm">View</Button></TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Grade 9B</TableCell>
                            <TableCell>88%</TableCell>
                            <TableCell><Button variant="outline" size="sm">View</Button></TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Grade 11C</TableCell>
                            <TableCell>91%</TableCell>
                            <TableCell><Button variant="outline" size="sm">View</Button></TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
      
      <DataVizSuggester />

    </div>
  );
}
