
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SchoolDashboard } from "@/components/education-department/school-dashboard";
import { useState } from "react";

export default function EducationDepartmentDashboard() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
        {!showDashboard ? (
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
        ) : (
            <SchoolDashboard />
        )}
    </div>
  );
}
