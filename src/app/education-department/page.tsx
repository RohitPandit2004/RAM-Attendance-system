
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SchoolDashboard } from "@/components/education-department/school-dashboard";
import { School } from "@/lib/types";

export default function EducationDepartmentDashboard({ selectedSchool, showDashboard, studentSummary }: { selectedSchool: School | null, showDashboard: boolean, studentSummary: string | null }) {

  return (
    <div>
        {!showDashboard || !selectedSchool ? (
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
            <SchoolDashboard school={selectedSchool} studentSummary={studentSummary} />
        )}
    </div>
  );
}
