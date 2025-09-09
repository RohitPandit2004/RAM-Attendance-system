
"use client";

import { useState, useTransition, useRef } from "react";
import {
  Building,
  Users,
  UserCheck,
  UserX,
  Search,
  Download,
  Loader2,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { schoolData as allSchoolData } from "@/lib/placeholder-data";
import { summarizeStudentData } from "@/ai/flows/summarize-student-data";
import { Input } from "@/components/ui/input";
import { SchoolDashboard } from "@/components/education-department/school-dashboard";
import { School } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function EducationDepartmentPage() {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isGenerating, startTransition] = useTransition();
  const [isExporting, setIsExporting] = useState(false);
  const [studentSummary, setStudentSummary] = useState<string | null>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleGenerateClick = () => {
    if (selectedSchoolId) {
      setShowDashboard(true);
      startTransition(async () => {
        setStudentSummary(null);
        const school = allSchoolData.find((s) => s.id === selectedSchoolId);
        if (school) {
          try {
            const summary = await summarizeStudentData({
              schoolName: school.name,
            });
            setStudentSummary(summary.summary);
          } catch(e) {
            toast({
              variant: "destructive",
              title: "Error",
              description: "Could not generate AI summary.",
            });
          }
        }
      });
    } else {
      setShowDashboard(false);
    }
  };

  const handleExportCSV = () => {
    const school = allSchoolData.find((s) => s.id === selectedSchoolId);
    if (!school) {
      toast({
        variant: "destructive",
        title: "Export Error",
        description: "Please select a school to export data.",
      });
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";

    // School Info
    csvContent += "School Information\n";
    csvContent += `Name,ID,Type,Address,Total Enrollment,Teacher-Student Ratio,Vacant Positions\n`;
    csvContent += `"${school.name}","${school.id}","${school.type}","${school.address}",${school.totalEnrolment},${school.teacherStudentRatio},${school.vacantPositions}\n`;
    csvContent += "\n";

    // Teacher Data
    if (school.teacherData && school.teacherData.length > 0) {
      csvContent += "Teacher Data\n";
      csvContent += "Name,Contact,Attendance (%)\n";
      school.teacherData.forEach(teacher => {
        csvContent += `"${teacher.name}","${teacher.contact}",${teacher.attendance}\n`;
      });
      csvContent += "\n";
    }

    // Finance Data
    if (school.costBreakdown && school.costBreakdown.length > 0) {
      csvContent += "Financial Breakdown\n";
      csvContent += "Category,Allocation,Expenditure,Status\n";
      school.costBreakdown.forEach(item => {
        csvContent += `"${item.category}",${item.allocation},${item.expenditure},${item.status}\n`;
      });
      csvContent += "\n";
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${school.name.replace(/\s+/g, '_')}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleExportPDF = () => {
    if (!dashboardRef.current) {
        toast({
            variant: "destructive",
            title: "Export Error",
            description: "Could not find the dashboard content to export.",
        });
        return;
    };

    setIsExporting(true);
    
    html2canvas(dashboardRef.current, {
        scale: 2,
        useCORS: true,
    }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        let width = pdfWidth;
        let height = width / ratio;

        // Handle pagination
        if (height > pdfHeight) {
            height = pdfHeight;
            width = height * ratio;
        }

        let position = 0;
        const pageHeight = pdf.internal.pageSize.getHeight();
        
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, height);
        let heightLeft = canvas.height * (pdfWidth / canvas.width) - pageHeight;
        
        while (heightLeft > 0) {
            position = -pageHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, height);
            heightLeft -= pageHeight;
        }
        
        pdf.save(`school-dashboard-report.pdf`);
        setIsExporting(false);
    }).catch(err => {
        console.error("Error exporting to PDF", err);
        toast({
            variant: "destructive",
            title: "Export Error",
            description: "Could not export the dashboard to PDF.",
        });
        setIsExporting(false);
    });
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

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
        <div className="relative md:col-span-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="md:col-span-1">
            <SelectValue placeholder="Select School Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-5">1-5</SelectItem>
            <SelectItem value="6-8">6-8</SelectItem>
            <SelectItem value="9-10">9-10</SelectItem>
            <SelectItem value="1-10">1-10</SelectItem>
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
        <Button onClick={handleGenerateClick} disabled={!selectedSchoolId || isGenerating} className="md:col-span-1 w-full text-base py-6">
          {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Dashboard
        </Button>
        <Button onClick={handleExportPDF} disabled={isExporting || !selectedSchoolId} className="md:col-span-1 w-full text-base py-6">
            {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            Export to PDF
          </Button>
        <Button onClick={handleExportCSV} disabled={!selectedSchoolId} className="md:col-span-1 w-full text-base py-6">
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
        </Button>
      </div>

      <div className="mt-6" ref={dashboardRef}>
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
