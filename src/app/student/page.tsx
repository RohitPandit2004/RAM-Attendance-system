"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadialChart } from "@/components/ui/radial-chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function StudentDashboard() {
  const attendance = {
    theory: 85,
    activity: 92,
    total: 88,
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs defaultValue="attendance" className="space-y-4">
        <TabsList>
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
      </Tabs>
    </div>
  );
}
