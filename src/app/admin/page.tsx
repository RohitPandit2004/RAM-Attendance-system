
"use client";

import { useState, useEffect } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Event = {
  id: number;
  title: string;
  date: Date;
  description: string;
};

function StudentAttendance() {
  const [selectedClass, setSelectedClass] = useState("5");
  const [attendancePercentage, setAttendancePercentage] = useState(0);

  useEffect(() => {
    setAttendancePercentage(Math.floor(Math.random() * 21) + 80);
  }, [selectedClass]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Class-wise Attendance</CardTitle>
        <CardDescription>
          Select a class to view its attendance percentage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Class" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => (
              <SelectItem key={grade} value={String(grade)}>
                Class {grade}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div>
          <Label>Attendance for Class {selectedClass}</Label>
          <div className="flex items-center gap-4">
            <Progress value={attendancePercentage} className="w-[60%]" />
            <span className="font-bold text-lg text-primary">{attendancePercentage}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TeacherAttendance() {
    const [selectedTeacher, setSelectedTeacher] = useState("Mr. Smith");
    const [attendancePercentage, setAttendancePercentage] = useState(0);
  
    const teachers = ["Mr. Smith", "Ms. Jones", "Mr. Williams", "Mrs. Brown", "Dr. Davis"];
  
    useEffect(() => {
      setAttendancePercentage(Math.floor(Math.random() * 11) + 90); // Teachers have higher attendance
    }, [selectedTeacher]);
  
    return (
      <Card>
        <CardHeader>
          <CardTitle>Teacher-wise Attendance</CardTitle>
          <CardDescription>
            Select a teacher to view their attendance percentage.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Teacher" />
            </SelectTrigger>
            <SelectContent>
              {teachers.map((teacher) => (
                <SelectItem key={teacher} value={teacher}>
                  {teacher}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div>
            <Label>Attendance for {selectedTeacher}</Label>
            <div className="flex items-center gap-4">
              <Progress value={attendancePercentage} className="w-[60%]" />
              <span className="font-bold text-lg text-primary">{attendancePercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

function EventUploading() {
    const [events, setEvents] = useState<Event[]>([]);
    const [title, setTitle] = useState('');
    const [date, setDate] = useState<Date>();
    const [description, setDescription] = useState('');
    const { toast } = useToast();
    const storageKey = 'admin-events';
  
    useEffect(() => {
      try {
        const storedEvents = localStorage.getItem(storageKey);
        if (storedEvents) {
          // Dates are stored as strings, so we need to convert them back to Date objects
          setEvents(JSON.parse(storedEvents).map((e: Event) => ({...e, date: new Date(e.date)})));
        }
      } catch (error) {
        console.error("Failed to parse events from localStorage", error);
      }
    }, []);
  
    const saveEvents = (updatedEvents: Event[]) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(updatedEvents));
      } catch (error)        {
        console.error("Failed to save events to localStorage", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not save event.",
        });
      }
    };
  
    const handleAddEvent = () => {
      if (!title || !date || !description) {
        toast({
          variant: "destructive",
          title: "Missing fields",
          description: "Please fill out all fields to add an event.",
        });
        return;
      }
      const newEvent: Event = { id: Date.now(), title, date, description };
      const updatedEvents = [...events, newEvent];
      setEvents(updatedEvents);
      saveEvents(updatedEvents);
      setTitle('');
      setDate(undefined);
      setDescription('');
      toast({
        title: "Event Added",
        description: "The new event has been added to the calendar.",
      });
    };

    const handleDeleteEvent = (id: number) => {
        const updatedEvents = events.filter(event => event.id !== id);
        setEvents(updatedEvents);
        saveEvents(updatedEvents);
        toast({
            title: "Event Deleted",
            description: "The event has been removed.",
        });
    };
  
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload a New Event</CardTitle>
            <CardDescription>
              Fill in the details to add a new event to the calendar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Event Title</Label>
              <Input id="event-title" placeholder="e.g., Annual Sports Day" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-date">Event Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-description">Description</Label>
              <Textarea
                id="event-description"
                placeholder="Details about the event..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>
            <Button onClick={handleAddEvent}>Add Event</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {events.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <p>No events scheduled.</p>
              </div>
            ) : (
                events.map((event) => (
                    <div key={event.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 border-b">
                      <div className="text-center w-12 flex-shrink-0">
                        <p className="text-sm font-medium text-muted-foreground">{format(event.date, "MMM")}</p>
                        <p className="text-2xl font-bold">{format(event.date, "dd")}</p>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{event.title}</p>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => handleDeleteEvent(event.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

function NewStudent() {
    const [dob, setDob] = useState<Date>();
    return (
        <Card>
        <CardHeader>
            <CardTitle>Register New Student</CardTitle>
            <CardDescription>Fill out the form to register a new student.</CardDescription>
        </CardHeader>
        <CardContent>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="student-name">Name</Label>
                        <Input id="student-name" placeholder="Full Name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="roll-no">Roll No.</Label>
                        <Input id="roll-no" placeholder="Roll Number" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="father-name">Father's Name</Label>
                        <Input id="father-name" placeholder="Father's Name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mother-name">Mother's Name</Label>
                        <Input id="mother-name" placeholder="Mother's Name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="contact">Contact</Label>
                        <Input id="contact" type="tel" placeholder="Phone Number" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="adhar-number">Aadhar Number</Label>
                        <Input id="adhar-number" placeholder="12-digit Aadhar Number" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select>
                            <SelectTrigger id="gender">
                                <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
                                !dob && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dob ? format(dob, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={dob}
                                onSelect={setDob}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="blood-group">Blood Group</Label>
                         <Select>
                            <SelectTrigger id="blood-group">
                                <SelectValue placeholder="Select Blood Group" />
                            </SelectTrigger>
                            <SelectContent>
                                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                                    <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="parent-email">Parent's Email</Label>
                        <Input id="parent-email" type="email" placeholder="Parent's Email Address" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" placeholder="Residential Address" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input id="username" placeholder="Create a username" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Create a password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="class">Class</Label>
                        <Select>
                            <SelectTrigger id="class">
                                <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                            <SelectContent>
                                {Array.from({ length: 12 }, (_, i) => i + 1).map(grade => (
                                    <SelectItem key={grade} value={String(grade)}>Class {grade}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Button type="submit">Register Student</Button>
            </form>
        </CardContent>
        </Card>
    );
}

function NewTeacher() {
    const [dob, setDob] = useState<Date>();
    return (
        <Card>
            <CardHeader>
                <CardTitle>Register New Teacher</CardTitle>
                <CardDescription>Fill out the form to register a new teacher.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="teacher-name">Name</Label>
                            <Input id="teacher-name" placeholder="Full Name" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-contact">Contact</Label>
                            <Input id="teacher-contact" type="tel" placeholder="Phone Number" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-email">Email</Label>
                            <Input id="teacher-email" type="email" placeholder="Email Address" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-qualification">Qualification</Label>
                            <Input id="teacher-qualification" placeholder="e.g., M.Sc. Physics" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="teacher-experience">Experience (in years)</Label>
                            <Input id="teacher-experience" type="number" placeholder="e.g. 5" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-dob">Date of Birth</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !dob && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dob ? format(dob, "PPP") : <span>Pick a date</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={dob}
                                    onSelect={setDob}
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="teacher-gender">Gender</Label>
                            <Select>
                                <SelectTrigger id="teacher-gender">
                                    <SelectValue placeholder="Select Gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-blood-group">Blood Group</Label>
                            <Select>
                                <SelectTrigger id="teacher-blood-group">
                                    <SelectValue placeholder="Select Blood Group" />
                                </SelectTrigger>
                                <SelectContent>
                                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="teacher-address">Address</Label>
                        <Textarea id="teacher-address" placeholder="Residential Address" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="teacher-username">Username</Label>
                            <Input id="teacher-username" placeholder="Create a username" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacher-password">Password</Label>
                            <Input id="teacher-password" type="password" placeholder="Create a password" />
                        </div>
                    </div>

                    <Button type="submit">Register Teacher</Button>
                </form>
            </CardContent>
        </Card>
    );
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded shadow-lg">
          <p className="font-bold">Performance</p>
          <p className="text-sm text-gray-700">{`Avg. Marks (%): ${payload[0].value}`}</p>
          <p className="text-sm text-gray-700">{`Attendance (%): ${payload[1].value}`}</p>
        </div>
      );
    }
  
    return null;
  };

function ClassPerformance() {
    const [selectedClass, setSelectedClass] = useState("5");
    const [performanceData, setPerformanceData] = useState([{
        name: `Class ${selectedClass}`,
        marks: 88,
        attendance: 91,
    }]);

    useEffect(() => {
        // Mock data generation
        setPerformanceData([{
            name: `Class ${selectedClass}`,
            marks: Math.floor(Math.random() * (95 - 60 + 1)) + 60, // Random marks between 60 and 95
            attendance: Math.floor(Math.random() * (100 - 75 + 1)) + 75, // Random attendance between 75 and 100
        }]);
    }, [selectedClass]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Class-wise Performance</CardTitle>
                <CardDescription>
                    Comparison of average marks and attendance for Class {selectedClass}.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((grade) => (
                            <SelectItem key={grade} value={String(grade)}>
                                Class {grade}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <div className="h-[400px] w-full p-4">
                    <ResponsiveContainer>
                        <BarChart
                            data={performanceData}
                            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} />
                            <YAxis
                                tickFormatter={(value) => `${value}%`}
                                domain={[0, 100]}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                            <Legend iconType="square" />
                            <Bar dataKey="marks" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} barSize={60} name="Avg. Marks (%)" />
                            <Bar dataKey="attendance" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} barSize={60} name="Attendance (%)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}


export default function AdminDashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs defaultValue="student-attendance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6 h-auto">
          <TabsTrigger value="student-attendance">Student Attendance</TabsTrigger>
          <TabsTrigger value="teacher-attendance">Teacher Attendance</TabsTrigger>
          <TabsTrigger value="event-uploading">Event Uploading</TabsTrigger>
          <TabsTrigger value="new-student">New Student</TabsTrigger>
          <TabsTrigger value="new-teacher">New Teacher</TabsTrigger>
          <TabsTrigger value="class-performance">Class Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="student-attendance">
          <StudentAttendance />
        </TabsContent>
        <TabsContent value="teacher-attendance">
          <TeacherAttendance />
        </TabsContent>
        <TabsContent value="event-uploading">
          <EventUploading />
        </TabsContent>
        <TabsContent value="new-student">
          <NewStudent />
        </TabsContent>
        <TabsContent value="new-teacher">
          <NewTeacher />
        </TabsContent>
        <TabsContent value="class-performance">
          <ClassPerformance />
        </TabsContent>
      </Tabs>
    </div>
  );
}

    