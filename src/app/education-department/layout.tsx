
"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { HelpCircle, LogOut, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useToast } from "@/hooks/use-toast";


export default function EducationDepartmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isExporting, setIsExporting] = useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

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
        const width = pdfWidth;
        let height = width / ratio;

        // Check if content exceeds one page and handle pagination
        const pageHeight = pdfHeight - 20; // with some margin
        let position = 0;
        
        pdf.addImage(imgData, 'PNG', 0, position, width, height);
        let heightLeft = height - pageHeight;
        
        while (heightLeft > 0) {
            position = -pageHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, width, height);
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


  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center justify-between border-b bg-background px-4 lg:px-6 gap-4 z-50">
        <div className="flex items-center gap-2">
          <Image
            src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png"
            alt="RAM Logo"
            width={32}
            height={32}
          />
          <h2 className="text-lg font-bold font-headline">R . A . M</h2>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-sm">
            <HelpCircle className="mr-2 h-4 w-4" />
            Instructions
          </Button>
          <Button onClick={handleExportPDF} disabled={isExporting} size="sm">
            {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            Export to PDF
          </Button>
          <Link href="/">
            <Button variant="outline" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 bg-muted/40 p-4 md:p-8">
        {/* Pass the ref to the children */}
        {children && React.cloneElement(children as React.ReactElement, { dashboardRef })}
      </main>
    </div>
  );
}
