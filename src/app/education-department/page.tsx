
"use client";

import { useState, useTransition } from "react";
import {
  Building,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  MapPin,
  Search,
  School as SchoolIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { schoolData as allSchoolData } from "@/lib/placeholder-data";
import { School } from "@/lib/types";
import { summarizeStudentData } from "@/ai/flows/summarize-student-data";
import { Input } from "@/components/ui/input";
import { SchoolDashboard } from "@/components/education-department/school-dashboard";

const kpiData = {
  totalSchools: {
    value: "1,250",
    change: "+20.1% from last month",
    icon: Building,
  },
  totalEnrollment: {
    value: "450,230",
    change: "+18.3% from last month",
    icon: Users,
  },
  avgAttendance: {
    value: "92.5%",
    change: "+2.1% from last month",
    icon: UserCheck,
  },
  vacantTeachers: {
    value: "78",
    change: "-5 from last month",
    icon: UserX,
    color: "text-red-500",
  },
};

export default function EducationDepartmentPage() {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isGenerating, startTransition] = useTransition();
  const [studentSummary, setStudentSummary] = useState<string | null>(null);

  const handleGenerateClick = () => {
    if (selectedSchoolId) {
      setShowDashboard(true);
      startTransition(async () => {
        const school = allSchoolData.find((s) => s.id === selectedSchoolId);
        if (school) {
          const summary = await summarizeStudentData({
            schoolName: school.name,
          });
          setStudentSummary(summary.summary);
        }
      });
    } else {
      setShowDashboard(false);
    }
  };

  const selectedSchool =
    allSchoolData.find((school) => school.id === selectedSchoolId) || null;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Enrolment
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">450,230</div>
            <p className="text-xs text-muted-foreground">
              +18.3% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Average Attendance
            </CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.5%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Vacant Teachers
            </CardTitle>
            <UserX className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">78</div>
            <p className="text-xs text-muted-foreground">-5 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="relative md:col-span-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="md:col-span-1">
            <SelectValue placeholder="School Type: 1-10" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="k10">K-10 School</SelectItem>
            <SelectItem value="k12">K-12 School</SelectItem>
            <SelectItem value="6-12">6-12 School</SelectItem>
          </SelectContent>
        </Select>
        <Select
          onValueChange={setSelectedSchoolId}
          value={selectedSchoolId ?? ""}
        >
          <SelectTrigger className="md:col-span-1">
            <SelectValue placeholder="Select a School" />
          </SelectTrigger>
          <SelectContent>
            {allSchoolData.map((school) => (
              <SelectItem key={school.id} value={school.id}>
                {school.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleGenerateClick} disabled={!selectedSchoolId} className="md:col-span-1 w-full text-base py-6">
          Generate Dashboard
        </Button>
      </div>

      <div className="mt-6">
        {showDashboard && selectedSchool ? (
          <SchoolDashboard
            school={selectedSchool}
            studentSummary={studentSummary}
            isGenerating={isGenerating}
          />
        ) : (
          <Card className="text-center p-8">
            <p className="text-muted-foreground">
              Please select a school type and a school, then click &quot;Generate
              Dashboard&quot; to see the detailed report.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
