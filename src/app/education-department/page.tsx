
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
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
import { Button } from "@/components/ui/button";
import {
  BarChart,
  LineChart,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  Bar,
  CartesianGrid,
} from "recharts";
import { schoolData, teacherData, financeData } from "@/lib/placeholder-data";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const kpiData = {
    totalSchools: 1250,
    totalEnrollment: 450230,
    avgAttendance: 92.5,
    vacantTeachers: 78
}

const studentCasteData = [
    { name: 'SC', value: 400 },
    { name: 'ST', value: 300 },
    { name: 'OBC', value: 300 },
    { name: 'General', value: 200 },
];

const enrolmentTrendData = [
    { month: 'Jan', enrolment: 2000 },
    { month: 'Feb', enrolment: 2100 },
    { month: 'Mar', enrolment: 2200 },
    { month: 'Apr', enrolment: 2300 },
    { month: 'May', enrolment: 2400 },
    { month: 'Jun', enrolment: 2500 },
];

const attendanceData = [
    { name: 'Jan', attendance: 90 },
    { name: 'Feb', attendance: 92 },
    { name: 'Mar', attendance: 88 },
    { name: 'Apr', attendance: 91 },
    { name: 'May', attendance: 93 },
    { name: 'Jun', attendance: 95 },
    { name: 'Jul', attendance: 94 },
    { name: 'Aug', attendance: 96 },
    { name: 'Sep', attendance: 97 },
    { name: 'Oct', attendance: 98 },
    { name: 'Nov', attendance: 95 },
    { name: 'Dec', attendance: 92 },
];

const budgetAllocationData = [
    { name: 'Salaries', value: 4000000 },
    { name: 'Mid-Day Meal', value: 1500000 },
    { name: 'Infrastructure', value: 2000000 },
    { name: 'Stationery', value: 500000 },
    { name: 'Other', value: 1000000 },
];

export default function EducationDepartmentDashboard() {
  const [teachers, setTeachers] = useState(teacherData);

  const markAllPresent = () => {
    setTeachers(teachers.map(t => ({...t, status: 'Present'})))
  }

  return (
    <div className="space-y-8">
        <section id="kpi-cards">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Schools</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{kpiData.totalSchools}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Total Enrolment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{kpiData.totalEnrollment.toLocaleString()}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Average Attendance (Monthly)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{kpiData.avgAttendance}%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Vacant Teacher Positions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-red-500">{kpiData.vacantTeachers}</p>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="student-info">
            <h2 className="text-2xl font-bold">Student Information</h2>
            <div className="grid gap-6 md:grid-cols-2 mt-4">
                <Card>
                    <CardHeader><CardTitle>Caste-wise Enrolment</CardTitle></CardHeader>
                    <CardContent>
                         <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={studentCasteData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                     {studentCasteData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Enrolment Trend (Monthly)</CardTitle></CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                           <LineChart data={enrolmentTrendData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="enrolment" stroke="#8884d8" />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="school-profile">
            <h2 className="text-2xl font-bold">School Profile & Infrastructure</h2>
            <Card className="mt-4">
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>School Name</TableHead>
                                <TableHead>ID</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>District</TableHead>
                                <TableHead>Students</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schoolData.map(school => (
                                <TableRow key={school.id} className="cursor-pointer hover:bg-muted" onClick={() => alert(`Showing details for ${school.name}`)}>
                                    <TableCell>{school.name}</TableCell>
                                    <TableCell>{school.id}</TableCell>
                                    <TableCell>{school.type}</TableCell>
                                    <TableCell>{school.district}</TableCell>
                                    <TableCell>{school.totalEnrolment}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </section>

        <section id="attendance-performance">
            <h2 className="text-2xl font-bold">Attendance & Performance</h2>
             <div className="grid gap-6 md:grid-cols-2 mt-4">
                 <Card>
                    <CardHeader><CardTitle>Student Attendance Trend (Yearly)</CardTitle></CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <LineChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="attendance" stroke="#82ca9d" name="Attendance %" />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Class Pass Ratio</CardTitle></CardHeader>
                    <CardContent>
                       <div className="h-[300px] flex items-center justify-center">
                           <p className="text-4xl font-bold text-green-600">88%</p>
                       </div>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="teacher-staff">
            <h2 className="text-2xl font-bold">Teacher & Staff</h2>
            <div className="flex justify-between items-center mt-4">
                <p>Teacher-to-Student Ratio: <span className="font-bold">1:28</span></p>
                <Button onClick={markAllPresent}>Mark All Teachers Present</Button>
            </div>
            <Card className="mt-4">
                 <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Teacher Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>School</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teachers.map(teacher => (
                                <TableRow key={teacher.contact}>
                                    <TableCell>{teacher.name}</TableCell>
                                    <TableCell>{teacher.contact}</TableCell>
                                    <TableCell>{teacher.school}</TableCell>
                                    <TableCell>{teacher.position}</TableCell>
                                    <TableCell>
                                        <Badge variant={teacher.status === 'Present' ? 'default' : 'destructive'} className={teacher.status === 'Present' ? 'bg-green-500' : 'bg-red-500'}>
                                            {teacher.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </section>

        <section id="finance-resources">
            <h2 className="text-2xl font-bold">Finance & Resource Management</h2>
            <div className="grid gap-6 md:grid-cols-2 mt-4">
                <Card>
                    <CardHeader><CardTitle>Budget Allocation</CardTitle></CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={budgetAllocationData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" label>
                                    {budgetAllocationData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value:number) => `₹${value.toLocaleString()}`} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Finance Overview</CardTitle></CardHeader>
                    <CardContent>
                        <p className="mb-4">Pending Bills: <span className="font-bold text-yellow-500">3</span></p>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Allocated</TableHead>
                                    <TableHead>Spent</TableHead>
                                    <TableHead>Pending</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {financeData.map(item => (
                                    <TableRow key={item.category}>
                                        <TableCell>{item.category}</TableCell>
                                        <TableCell>₹{item.allocated.toLocaleString()}</TableCell>
                                        <TableCell>₹{item.spent.toLocaleString()}</TableCell>
                                        <TableCell>₹{(item.allocated - item.spent).toLocaleString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </section>

        <footer className="text-center text-sm text-muted-foreground mt-8 py-4 border-t">
            Built for Government Education Department • Demo Data • Open to customization
        </footer>
    </div>
  );
}
