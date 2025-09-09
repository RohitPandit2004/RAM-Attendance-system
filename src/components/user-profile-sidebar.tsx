
"use client";

import { Role } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const profileData: Record<Role, Record<string, string>> = {
    student: {
        name: "Jane Doe",
        id: "12345",
        "Roll No": "101",
        Age: "17",
        Email: "jane.doe@example.com",
        Address: "123 Learning Ln",
        Contact: "(123) 456-7890",
        Grade: "10th",
        Subject: "Mathematics",
        "D.O.B": "01/01/2007",
        "Blood G.": "O+",
    },
    teacher: {
        name: "John Smith",
        id: "T-54321",
        "Employee ID": "E-987",
        Age: "42",
        Email: "john.smith@example.com",
        "Office": "Room 301",
        Contact: "(987) 654-3210",
        "Department": "Science",
        "Qualification": "M.Sc. Physics",
        "Joined": "15/07/2010",
    },
    admin: {
        name: "Admin User",
        id: "A-001",
        "Role": "School Administrator",
        "Age": "38",
        "Email": "admin@ram.com",
        "Office": "Main Office",
        "Contact": "(555) 123-4567",
        "Permissions": "Full Access",
        "D.O.B": "10/05/1986",
    },
    "education-department": {
        name: "Edu Official",
        id: "ED-007",
        "Department": "Dept. of Schooling",
        "Age": "45",
        "Email": "edu.off@gov.in",
        "Location": "District HQ",
        "Contact": "(111) 222-3333",
        "Jurisdiction": "North District",
        "D.O.B": "22/11/1979",
    },
};

const ProfileDetail = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-center text-sm">
        <span className="font-semibold text-profile-sidebar-foreground/80">{label}:</span>
        <span className="text-right">{value}</span>
    </div>
);


export function UserProfileSidebar({ role }: { role: Role }) {
    const data = profileData[role];
    const { name, id, ...details } = data;

    return (
        <div className="flex flex-col h-full p-4 space-y-6 overflow-y-auto">
            <div className="flex justify-center pt-4">
                <Avatar className="h-28 w-28 border-4 border-white">
                    <AvatarImage src="https://i.postimg.cc/qR7d7yY4/oranges.jpg" alt={name} data-ai-hint="tree fruit" />
                    <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
            
            <Card className="bg-profile-card text-profile-card-foreground border-0 shadow-lg">
                <CardHeader className="text-center p-4">
                    <CardTitle className="text-2xl">{name}</CardTitle>
                    <p className="text-sm opacity-80">ID: {id}</p>
                </CardHeader>
            </Card>

            <div className="flex-1 space-y-3 px-2">
                {Object.entries(details).map(([key, value]) => (
                    <ProfileDetail key={key} label={key} value={value} />
                ))}
            </div>
        </div>
    );
}
