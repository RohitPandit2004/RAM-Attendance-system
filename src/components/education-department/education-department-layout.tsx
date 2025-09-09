
"use client";

import Link from "next/link";
import { Download, Info, Building, Users, UserCheck, UserX, Search, LogOut } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, Children, cloneElement, isValidElement, useTransition } from "react";
import { schoolData } from "@/lib/placeholder-data";
import { School } from "@/lib/types";
import { summarizeStudentData } from "@/ai/flows/summarize-student-data";
import { useToast } from "@/hooks/use-toast";


export function EducationDepartmentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPending, startTransition] = useTransition();
  const [showDashboard, setShowDashboard] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [studentSummary, setStudentSummary] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateDashboard = async () => {
    if (selectedSchool) {
      setShowDashboard(true);
      startTransition(async () => {
        try {
          const summary = await summarizeStudentData({schoolName: selectedSchool.name});
          setStudentSummary(summary.summary);
        } catch (error) {
          console.error(error);
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not generate AI summary.",
          });
        }
      });

    } else {
        toast({
            variant: "destructive",
            title: "No School Selected",
            description: "Please select a school before generating the dashboard.",
        });
    }
  }

  const childrenWithProps = Children.map(children, child => {
    if (isValidElement(child)) {
      // @ts-expect-error - selectedSchool and showDashboard are valid props
      return cloneElement(child, { selectedSchool, showDashboard, studentSummary, isGenerating: isPending });
    }
    return child;
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
       <header className="sticky top-0 flex h-16 items-center justify-between border-b bg-background px-6 gap-4 z-50">
        <div className="flex items-center gap-4">
          <Image
            src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png"
            alt="RAM Logo"
            width={40}
            height={40}
          />
          <h1 className="text-xl font-bold font-headline text-primary">R.A.M</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </Button>
           <Button variant="ghost" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export to PDF
          </Button>
          <Button variant="ghost" size="sm">
            <Info className="mr-2 h-4 w-4" />
            Instructions
          </Button>
          <Link href="/">
            <Button variant="outline" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 p-6 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
                    <Building className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">1,250</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Enrolment</CardTitle>
                    <Users className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">450,230</div>
                    <p className="text-xs text-muted-foreground">+18.3% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Average Attendance</CardTitle>
                    <UserCheck className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">92.5%</div>
                    <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Vacant Teachers</CardTitle>
                    <UserX className="h-5 w-5 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-red-500">78</div>
                    <p className="text-xs text-muted-foreground">-5 from last month</p>
                </CardContent>
            </Card>
        </div>

        <div className="bg-background p-4 rounded-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="School Type: 1-10" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-10">1-10</SelectItem>
                <SelectItem value="1-5">1-5</SelectItem>
                <SelectItem value="6-8">6-8</SelectItem>
                <SelectItem value="9-10">9-10</SelectItem>
              </SelectContent>
            </Select>
            <Select onValueChange={(value) => setSelectedSchool(schoolData.find(s => s.id === value) || null)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a School" />
              </SelectTrigger>
              <SelectContent>
                {schoolData.map(school => (
                    <SelectItem key={school.id} value={school.id}>{school.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button className="w-full bg-primary/80 hover:bg-primary" onClick={handleGenerateDashboard} disabled={isPending}>
                {isPending ? 'Generating...' : 'Generate Dashboard'}
            </Button>
          </div>
        </div>
        
        { childrenWithProps }
      </main>
    </div>
  );
}
