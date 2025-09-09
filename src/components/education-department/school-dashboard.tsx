
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { School } from "@/lib/types";
import { GraduationCap, MapPin, Building, Users } from "lucide-react";
import "./school-dashboard.css";

const InfoItem = ({ icon: Icon, title, value }: { icon: React.ElementType, title: string, value: string }) => (
    <div className="flex items-center gap-4">
        <Icon className="h-6 w-6 text-primary" />
        <div>
            <p className="text-sm font-semibold text-muted-foreground">{title}</p>
            <p className="text-base font-bold">{value}</p>
        </div>
    </div>
);

export function SchoolDashboard({ school }: { school: School | null }) {
    if (!school) {
        return null;
    }
  return (
    <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">School Profile & Infrastructure</h2>
      <Card>
        <CardHeader>
            <CardTitle className="text-2xl">{school.name}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <InfoItem icon={GraduationCap} title="School ID" value={school.id} />
                <InfoItem icon={MapPin} title="Address" value={school.address} />
                <InfoItem icon={Building} title="School Type" value={school.type} />
                <InfoItem icon={Users} title="Total Enrolment" value={String(school.totalEnrolment)} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
