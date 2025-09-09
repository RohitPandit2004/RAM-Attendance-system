
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { GraduationCap, Users, Ratio, CheckCircle, Calendar, Megaphone } from "lucide-react";
import Image from "next/image";
import "./school-dashboard.css";

const attendanceData = [
    { name: 'Jan', Attendance: 88 },
    { name: 'Feb', Attendance: 92 },
    { name: 'Mar', Attendance: 90 },
    { name: 'Apr', Attendance: 95 },
    { name: 'May', Attendance: 93 },
    { name: 'Jun', Attendance: 96 },
];

const genderData = [
    { name: 'Male', value: 450, color: '#3b82f6' },
    { name: 'Female', value: 550, color: '#fb7185' },
];

const ratioData = [
    { name: "Students", value: 25, fill: "#3b82f6" },
    { name: "Teachers", value: 1, fill: "#f59e0b" },
];

const notices = [
    { id: 1, title: 'Annual Sports Day', date: '2024-09-15' },
    { id: 2, title: 'Parent-Teacher Meeting', date: '2024-09-20' },
    { id: 3, title: 'Science Exhibition', date: '2024-10-05' },
    { id: 4, title: 'Winter Vacation', date: '2024-12-23' },
];

export function SchoolDashboard() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <Image src="https://i.postimg.cc/8PPHv8q5/school-logo.png" alt="School Logo" width={80} height={80} data-ai-hint="logo school" />
            <div>
                <CardTitle className="text-3xl">Northwood High School</CardTitle>
                <CardDescription>Principal: Dr. Jane Doe</CardDescription>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Affiliated with Central Board of Secondary Education</span>
                </div>
            </div>
        </CardHeader>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                <CheckCircle className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">95.2%</div>
                <p className="text-xs text-green-600">+1.2% from last month</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Graduation Rate</CardTitle>
                <GraduationCap className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">98%</div>
                 <p className="text-xs text-green-600">+0.5% from last year</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Student-Teacher Ratio</CardTitle>
                <Ratio className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">25:1</div>
                <p className="text-xs text-muted-foreground">Maintained from last year</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Enrolment</CardTitle>
                <Users className="h-5 w-5 text-indigo-500" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">1,234</div>
                <p className="text-xs text-green-600">+5% from last year</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Attendance Trends</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attendanceData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis unit="%" domain={[80, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="Attendance" stroke="#3b82f6" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Student-Teacher Ratio</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={ratioData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                             {ratioData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold fill-foreground">
                            25:1
                        </text>
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Gender Distribution</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={genderData} layout="vertical" margin={{ left: 10, right: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={60} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" name="Students">
                            {genderData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Megaphone />Recent Notices</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {notices.map(notice => (
                        <li key={notice.id} className="flex items-start gap-4">
                            <Calendar className="h-5 w-5 mt-1 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">{notice.title}</p>
                                <p className="text-sm text-muted-foreground">{notice.date}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
       </div>
    </div>
  );
}
