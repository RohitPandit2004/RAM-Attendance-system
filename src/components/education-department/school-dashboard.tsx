
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { School } from "@/lib/types";
import { GraduationCap, MapPin, Building, Users, AlertTriangle } from "lucide-react";
import "./school-dashboard.css";
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Line, XAxis, YAxis, Tooltip, Bar, BarChart, LineChart } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";

const InfoItem = ({ icon: Icon, title, value }: { icon: React.ElementType, title: string, value: string | number }) => (
    <div className="flex items-center gap-4">
        <Icon className="h-6 w-6 text-primary" />
        <div>
            <p className="text-sm font-semibold text-muted-foreground">{title}</p>
            <p className="text-base font-bold">{value}</p>
        </div>
    </div>
);

export function SchoolDashboard({ school, studentSummary, isGenerating }: { school: School | null, studentSummary: string | null, isGenerating: boolean }) {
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
                    <InfoItem icon={Users} title="Total Enrollment" value={String(school.totalEnrolment)} />
                </div>
            </CardContent>
        </Card>

        <h2 className="text-3xl font-bold tracking-tight">Student Information</h2>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>AI-Generated Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{isGenerating ? "Generating summary..." : studentSummary || "No summary available."}</p>
                </CardContent>
            </Card>
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Caste-wise Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={school.casteData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {school.casteData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Academic Performance Trend</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={school.academicPerformanceData}>
                        <XAxis dataKey="grade" name="Grade" />
                        <YAxis unit="%" />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <h2 className="text-3xl font-bold tracking-tight">Attendance & Performance</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Monthly Attendance Report</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={school.attendanceData}>
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="present" stackId="a" fill="hsl(var(--primary))" name="Present"/>
                            <Bar dataKey="absent" stackId="a" fill="hsl(var(--destructive))" name="Absent"/>
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Class-wise Pass/Fail Ratio</CardTitle>
                    <CardDescription>
                        <Select defaultValue="all">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Classes</SelectItem>
                                {Array.from({ length: 10 }, (_, i) => i + 1).map(grade => (
                                    <SelectItem key={grade} value={String(grade)}>Class {grade}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={school.passFailData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {school.passFailData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
        
        <h2 className="text-3xl font-bold tracking-tight">Teacher & Staff Data</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1 flex flex-col justify-around">
                <CardHeader>
                    <CardTitle>Key Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <InfoItem icon={Users} title="Teacher-to-Student Ratio" value={school.teacherStudentRatio} />
                    <InfoItem icon={AlertTriangle} title="Vacant Positions" value={school.vacantPositions} />
                </CardContent>
                 <CardHeader>
                    <CardTitle>AI-Generated Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">The school maintains a healthy teacher-student ratio. However, there are {school.vacantPositions} vacant positions, primarily in STEM subjects, which may impact academic delivery if not filled soon.</p>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Teacher List & Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Attendance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {school.teacherData.map(teacher => (
                                <TableRow key={teacher.name}>
                                    <TableCell>{teacher.name}</TableCell>
                                    <TableCell>{teacher.contact}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Progress value={teacher.attendance} className="w-[60%]" />
                                            <span>{teacher.attendance}%</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <h2 className="text-3xl font-bold tracking-tight">Finance & Resource Management</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Budget Allocation vs Expenditure</CardTitle>
                </CardHeader>
                <CardContent>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={school.financeData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {school.financeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value:number) => `₹${value.toLocaleString()}`} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Monthly Cost Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Category</TableHead>
                                <TableHead>Allocation</TableHead>
                                <TableHead>Expenditure</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {school.costBreakdown.map(item => (
                                <TableRow key={item.category}>
                                    <TableCell>{item.category}</TableCell>
                                    <TableCell>₹{item.allocation.toLocaleString()}</TableCell>
                                    <TableCell>₹{item.expenditure.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Paid' ? 'default' : 'destructive'} className={item.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                            {item.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
