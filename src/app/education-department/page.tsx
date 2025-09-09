
"use client";

import { BarChart as BarChartComponent } from "@/components/ui/bar-chart";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { DataVizSuggester } from "@/components/dashboard/data-viz-suggester";
import { schoolData } from "@/lib/placeholder-data";
import type { ChartConfig } from "@/components/ui/chart";
import { DollarSign, FileText, GraduationCap } from "lucide-react";

const schoolChartConfig = {
  attendanceRate: { label: "Attendance (%)", color: "hsl(var(--primary))" },
  graduationRate: { label: "Graduation (%)", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

export default function EducationDepartmentDashboard() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold font-headline">Education Department Dashboard</h1>

       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Graduation Rate
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(schoolData.reduce((acc, s) => acc + s.graduationRate, 0) / schoolData.length).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Across all schools
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Budget Allocated
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12.5M</div>
            <p className="text-xs text-muted-foreground">
              For the current fiscal year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Reports Pending
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Awaiting quarterly reviews
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>School Performance Overview</CardTitle>
          <CardDescription>
            Key performance indicators across different schools in the district.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BarChartComponent
            data={schoolData.map(s => ({...s, name: s.name.replace(' ', '\n')}))}
            chartConfig={schoolChartConfig}
            className="h-96"
          />
        </CardContent>
      </Card>

      <DataVizSuggester />
    </div>
  );
}
