
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function EducationDepartmentDashboard() {
  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
            Please select a school type and a school, then click "Generate Dashboard" to see the results.
        </CardDescription>
      </CardContent>
    </Card>
  );
}
