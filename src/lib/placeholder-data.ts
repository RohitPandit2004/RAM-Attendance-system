
import { School } from "./types";

export const schoolData = [
    {
        id: "SCH-001",
        name: "Northwood High",
        type: "K-10 School",
        district: "North District",
        totalEnrolment: 1100,
        address: "", // Added to satisfy type, but not used in new layout
        casteData: [],
        academicPerformanceData: [],
        attendanceData: [],
        passFailData: [],
        teacherData: [],
        financeData: [],
        costBreakdown: [],
        teacherStudentRatio: "",
        vacantPositions: 0,
    },
    {
        id: "SCH-002",
        name: "Riverdale Secondary",
        type: "K-10 School",
        district: "West District",
        totalEnrolment: 1250,
        address: "",
        casteData: [],
        academicPerformanceData: [],
        attendanceData: [],
        passFailData: [],
        teacherData: [],
        financeData: [],
        costBreakdown: [],
        teacherStudentRatio: "",
        vacantPositions: 0,
    },
    {
        id: "SCH-035",
        name: "International Scholars",
        type: "K-12 School",
        district: "Capital Region",
        totalEnrolment: 950,
        address: "",
        casteData: [],
        academicPerformanceData: [],
        attendanceData: [],
        passFailData: [],
        teacherData: [],
        financeData: [],
        costBreakdown: [],
        teacherStudentRatio: "",
        vacantPositions: 0,
    },
    {
        id: "SCH-004",
        name: "Mountain View Academy",
        type: "6-12 School",
        district: "Mountain District",
        totalEnrolment: 800,
        address: "",
        casteData: [],
        academicPerformanceData: [],
        attendanceData: [],
        passFailData: [],
        teacherData: [],
        financeData: [],
        costBreakdown: [],
        teacherStudentRatio: "",
        vacantPositions: 0,
    },
];

export const teacherData = [
    { name: 'Mr. Sharma', contact: '9876543210', school: 'Northwood High', position: 'TGT Science', status: 'Present' },
    { name: 'Ms. Gupta', contact: '8765432109', school: 'Riverdale Secondary', position: 'PGT English', status: 'Present' },
    { name: 'Mr. Singh', contact: '7654321098', school: 'Northwood High', position: 'PGT Maths', status: 'Absent' },
    { name: 'Mrs. Patel', contact: '6543210987', school: 'Mountain View Academy', position: 'TGT Social Studies', status: 'Present' },
];

export const financeData = [
    { category: 'Salaries', allocated: 400000, spent: 400000 },
    { category: 'Infrastructure', allocated: 200000, spent: 150000 },
    { category: 'Utilities', allocated: 50000, spent: 45000 },
    { category: 'Events', allocated: 50000, spent: 25000 },
    { category: 'Supplies', allocated: 100000, spent: 80000 },
];

export const eventsData = [];
export const homeworkData = [];
