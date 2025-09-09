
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

const InfoItem = ({ icon: Icon, title, value }: { icon: React.ElementType, title: string, value: string }) => (
    <div className="flex items-center gap-4">
        <Icon className="h-6 w-6 text-primary" />
        <div>
            <p className="text-sm font-semibold text-muted-foreground">{title}</p>
            <p className="text-base font-bold">{value}</p>
        </div>
    </div>
);

const casteData = [
    { name: 'SC', value: 18, color: 'hsl(var(--chart-1))' },
    { name: 'ST', value: 12, color: 'hsl(var(--chart-2))' },
    { name: 'OBC', value: 45, color: 'hsl(var(--chart-3))' },
    { name: 'General', value: 25, color: 'hsl(var(--chart-4))' },
];

const academicPerformanceData = [
    { grade: '1', score: 65 },
    { grade: '2', score: 68 },
    { grade: '3', score: 72 },
    { grade: '4', score: 75 },
    { grade: '5', score: 78 },
    { grade: '6', score: 80 },
    { grade: '7', score: 82 },
    { grade: '8', score: 85 },
    { grade: '9', score: 88 },
    { grade: '10', score: 90 },
];

const attendanceData = [
    { month: 'Jan', present: 95, absent: 5 },
    { month: 'Feb', present: 92, absent: 8 },
    { month: 'Mar', present: 90, absent: 10 },
    { month: 'Apr', present: 96, absent: 4 },
    { month: 'May', present: 88, absent: 12 },
    { month: 'Jun', present: 91, absent: 9 },
    { month: 'Jul', present: 93, absent: 7 },
    { month: 'Aug', present: 94, absent: 6 },
    { month: 'Sep', present: 95, absent: 5 },
    { month: 'Oct', present: 97, absent: 3 },
    { month: 'Nov', present: 96, absent: 4 },
    { month: 'Dec', present: 98, absent: 2 },
];

const passFailData = [
    { name: 'Pass', value: 85, color: 'hsl(var(--primary))' },
    { name: 'Fail', value: 15, color: 'hsl(var(--destructive))' },
];

const teacherData = [
    { name: 'Mr. Sharma', contact: '9876543210', attendance: 98 },
    { name: 'Ms. Gupta', contact: '8765432109', attendance: 95 },
    { name: 'Mr. Singh', contact: '7654321098', attendance: 99 },
    { name: 'Mrs. Patel', contact: '6543210987', attendance: 92 },
    { name: 'Dr. Verma', contact: '5432109876', attendance: 100 },
];

const financeData = [
    { name: 'Allocated', value: 800000, color: 'hsl(var(--primary))'},
    { name: 'Spent', value: 650000, color: 'hsl(var(--accent))' },
];

const costBreakdown = [
    { category: 'Salaries', allocation: 400000, expenditure: 400000, status: 'Paid' },
    { category: 'Infrastructure', allocation: 200000, expenditure: 150000, status: 'Paid' },
    { category: 'Utilities', allocation: 50000, expenditure: 45000, status: 'Paid' },
    { category: 'Events', allocation: 50000, expenditure: 25000, status: 'Pending' },
    { category: 'Supplies', allocation: 100000, expenditure: 80000, status: 'Paid' },
];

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
                            <Pie data={casteData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {casteData.map((entry, index) => (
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
                    <LineChart data={academicPerformanceData}>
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
                        <BarChart data={attendanceData}>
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
                            <Pie data={passFailData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {passFailData.map((entry, index) => (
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
                    <InfoItem icon={Users} title="Teacher-to-Student Ratio" value="1:31" />
                    <InfoItem icon={AlertTriangle} title="Vacant Positions" value="9" />
                </CardContent>
                 <CardHeader>
                    <CardTitle>AI-Generated Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">The school maintains a healthy teacher-student ratio. However, there are 9 vacant positions, primarily in STEM subjects, which may impact academic delivery if not filled soon.</p>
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
                            {teacherData.map(teacher => (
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
                            <Pie data={financeData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {financeData.map((entry, index) => (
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
                            {costBreakdown.map(item => (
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
