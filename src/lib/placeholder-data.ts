
import { School } from "./types";

export const attendanceData = [
    { month: "Jan", present: 90, total: 100 },
    { month: "Feb", present: 92, total: 100 },
    { month: "Mar", present: 85, total: 100 },
    { month: "Apr", present: 95, total: 100 },
    { month: "May", present: 88, total: 100 },
    { month: "Jun", present: 98, total: 100 },
  ];
  
  export const eventsData = [
    {
      id: 1,
      date: "2024-11-05",
      title: "Cultural Fest \"AURA 2024\"",
      description: "A celebration of art, music, and dance.",
    },
    {
      id: 2,
      date: "2024-12-22",
      title: "Winter Break",
      description: "School closed for winter vacation.",
    },
    {
      id: 3,
      date: "2025-01-18",
      title: "Charity Bake Sale",
      description: "Fundraiser for local charity.",
    },
     {
      id: 4,
      date: "2024-08-15",
      title: "Science Fair",
      description: "Annual school-wide science fair. Submissions due by Aug 10.",
    },
    {
      id: 5,
      date: "2024-09-01",
      title: "Parent-Teacher Meeting",
      description: "Discuss student progress for the first quarter.",
    },
    {
      id: 6,
      date: "2024-09-20",
      title: "Sports Day",
      description: "Track and field events for all grades.",
    },
  ];
  
  export const homeworkData = [
    {
      title: "Algebraic Equations",
      subject: "Mathematics",
      description: "Solve the attached sheet of 20 algebraic problems.",
    },
    {
      title: "The Roman Empire",
      subject: "History",
      description: "Write a 500-word essay on the rise and fall of the Roman Empire.",
    },
    {
      title: "Photosynthesis Project",
      subject: "Science",
      description: "Create a presentation explaining the process of photosynthesis.",
    },
    {
      title: "Poetry Analysis",
      subject: "Literature",
      description: "Analyze the use of metaphors in Robert Frost's \"The Road Not Taken\".",
    },
  ];
  
  export const overallPerformanceData = [
    { name: "Q1", attendance: 85, grades: 78 },
    { name: "Q2", attendance: 90, grades: 82 },
    { name: "Q3", attendance: 88, grades: 85 },
    { name: "Q4", attendance: 92, grades: 88 },
  ];
  
  export const userRegistrations = [
      { role: 'Students', 'new': 120, total: 1500 },
      { role: 'Teachers', 'new': 5, total: 80 },
      { role: 'Admins', 'new': 1, total: 5 },
  ];

  export const schoolData: School[] = [
    {
      id: "SCH-001",
      name: "Northwood High",
      address: "123 Main St",
      type: "K-10 School",
      totalEnrolment: 1100,
      casteData: [
          { name: 'SC', value: 18, color: 'hsl(var(--chart-1))' },
          { name: 'ST', value: 12, color: 'hsl(var(--chart-2))' },
          { name: 'OBC', value: 45, color: 'hsl(var(--chart-3))' },
          { name: 'General', value: 25, color: 'hsl(var(--chart-4))' },
      ],
      academicPerformanceData: [
          { grade: '1', score: 65 }, { grade: '2', score: 68 }, { grade: '3', score: 72 }, { grade: '4', score: 75 }, { grade: '5', score: 78 }, { grade: '6', score: 80 }, { grade: '7', score: 82 }, { grade: '8', score: 85 }, { grade: '9', score: 88 }, { grade: '10', score: 90 },
      ],
      attendanceData: [
        { month: 'Jan', present: 95, absent: 5 }, { month: 'Feb', present: 92, absent: 8 }, { month: 'Mar', present: 90, absent: 10 }, { month: 'Apr', present: 96, absent: 4 }, { month: 'May', present: 88, absent: 12 }, { month: 'Jun', present: 91, absent: 9 }, { month: 'Jul', present: 93, absent: 7 }, { month: 'Aug', present: 94, absent: 6 }, { month: 'Sep', present: 95, absent: 5 }, { month: 'Oct', present: 97, absent: 3 }, { month: 'Nov', present: 96, absent: 4 }, { month: 'Dec', present: 98, absent: 2 },
      ],
      passFailData: [
          { name: 'Pass', value: 85, color: 'hsl(var(--primary))' }, { name: 'Fail', value: 15, color: 'hsl(var(--destructive))' },
      ],
      teacherData: [
          { name: 'Mr. Sharma', contact: '9876543210', attendance: 98 }, { name: 'Ms. Gupta', contact: '8765432109', attendance: 95 }, { name: 'Mr. Singh', contact: '7654321098', attendance: 99 }, { name: 'Mrs. Patel', contact: '6543210987', attendance: 92 }, { name: 'Dr. Verma', contact: '5432109876', attendance: 100 },
      ],
      financeData: [
          { name: 'Allocated', value: 800000, color: 'hsl(var(--primary))'}, { name: 'Spent', value: 650000, color: 'hsl(var(--accent))' },
      ],
      costBreakdown: [
          { category: 'Salaries', allocation: 400000, expenditure: 400000, status: 'Paid' }, { category: 'Infrastructure', allocation: 200000, expenditure: 150000, status: 'Paid' }, { category: 'Utilities', allocation: 50000, expenditure: 45000, status: 'Paid' }, { category: 'Events', allocation: 50000, expenditure: 25000, status: 'Pending' }, { category: 'Supplies', allocation: 100000, expenditure: 80000, status: 'Paid' },
      ],
      teacherStudentRatio: "1:22",
      vacantPositions: 5,
    },
    {
      id: "SCH-002",
      name: "Riverdale Secondary",
      address: "456 Oak Ave",
      type: "K-10 School",
      totalEnrolment: 1250,
      casteData: [
        { name: 'SC', value: 22, color: 'hsl(var(--chart-1))' }, { name: 'ST', value: 8, color: 'hsl(var(--chart-2))' }, { name: 'OBC', value: 50, color: 'hsl(var(--chart-3))' }, { name: 'General', value: 20, color: 'hsl(var(--chart-4))' },
      ],
      academicPerformanceData: [
        { grade: '1', score: 62 }, { grade: '2', score: 65 }, { grade: '3', score: 70 }, { grade: '4', score: 72 }, { grade: '5', score: 75 }, { grade: '6', score: 78 }, { grade: '7', score: 80 }, { grade: '8', score: 83 }, { grade: '9', score: 85 }, { grade: '10', score: 88 },
      ],
      attendanceData: [
        { month: 'Jan', present: 93, absent: 7 }, { month: 'Feb', present: 90, absent: 10 }, { month: 'Mar', present: 88, absent: 12 }, { month: 'Apr', present: 94, absent: 6 }, { month: 'May', present: 86, absent: 14 }, { month: 'Jun', present: 89, absent: 11 }, { month: 'Jul', present: 91, absent: 9 }, { month: 'Aug', present: 92, absent: 8 }, { month: 'Sep', present: 93, absent: 7 }, { month: 'Oct', present: 95, absent: 5 }, { month: 'Nov', present: 94, absent: 6 }, { month: 'Dec', present: 96, absent: 4 },
      ],
      passFailData: [
          { name: 'Pass', value: 82, color: 'hsl(var(--primary))' }, { name: 'Fail', value: 18, color: 'hsl(var(--destructive))' },
      ],
      teacherData: [
          { name: 'Mr. Khan', contact: '9123456789', attendance: 97 }, { name: 'Ms. Reddy', contact: '8123456789', attendance: 96 },
      ],
      financeData: [
          { name: 'Allocated', value: 950000, color: 'hsl(var(--primary))'}, { name: 'Spent', value: 850000, color: 'hsl(var(--accent))' },
      ],
      costBreakdown: [
          { category: 'Salaries', allocation: 500000, expenditure: 500000, status: 'Paid' }, { category: 'Infrastructure', allocation: 250000, expenditure: 200000, status: 'Paid' }, { category: 'Events', allocation: 75000, expenditure: 50000, status: 'Pending' },
      ],
      teacherStudentRatio: "1:25",
      vacantPositions: 9,
    },
    {
      id: "SCH-035",
      name: "International Scholars",
      address: "545 International Dr",
      type: "K-10 School",
      totalEnrolment: 950,
      casteData: [
        { name: 'SC', value: 10, color: 'hsl(var(--chart-1))' }, { name: 'ST', value: 5, color: 'hsl(var(--chart-2))' }, { name: 'OBC', value: 35, color: 'hsl(var(--chart-3))' }, { name: 'General', value: 50, color: 'hsl(var(--chart-4))' },
      ],
      academicPerformanceData: [
        { grade: '1', score: 75 }, { grade: '2', score: 78 }, { grade: '3', score: 82 }, { grade: '4', score: 85 }, { grade: '5', score: 88 }, { grade: '6', score: 90 }, { grade: '7', score: 92 }, { grade: '8', score: 94 }, { grade: '9', score: 95 }, { grade: '10', score: 98 },
      ],
      attendanceData: [
        { month: 'Jan', present: 98, absent: 2 }, { month: 'Feb', present: 97, absent: 3 }, { month: 'Mar', present: 95, absent: 5 }, { month: 'Apr', present: 98, absent: 2 }, { month: 'May', present: 94, absent: 6 }, { month: 'Jun', present: 96, absent: 4 }, { month: 'Jul', present: 97, absent: 3 }, { month: 'Aug', present: 98, absent: 2 }, { month: 'Sep', present: 99, absent: 1 }, { month: 'Oct', present: 99, absent: 1 }, { month: 'Nov', present: 98, absent: 2 }, { month: 'Dec', present: 100, absent: 0 },
      ],
      passFailData: [
          { name: 'Pass', value: 96, color: 'hsl(var(--primary))' }, { name: 'Fail', value: 4, color: 'hsl(var(--destructive))' },
      ],
      teacherData: [
          { name: 'Dr. Evelyn Reed', contact: '7890123456', attendance: 99 }, { name: 'Mr. Benjamin Carter', contact: '6789012345', attendance: 98 },
      ],
      financeData: [
          { name: 'Allocated', value: 1200000, color: 'hsl(var(--primary))'}, { name: 'Spent', value: 1100000, color: 'hsl(var(--accent))' },
      ],
      costBreakdown: [
          { category: 'Salaries', allocation: 700000, expenditure: 700000, status: 'Paid' }, { category: 'Infrastructure', allocation: 300000, expenditure: 250000, status: 'Paid' }, { category: 'Technology', allocation: 100000, expenditure: 100000, status: 'Paid' }, { category: 'Events', allocation: 100000, expenditure: 50000, status: 'Pending' },
      ],
      teacherStudentRatio: "1:18",
      vacantPositions: 2,
    },
    {
      id: "SCH-004",
      name: "Mountain View Academy",
      address: "789 Pine Ln",
      type: "K-10 School",
      totalEnrolment: 800,
      casteData: [
        { name: 'SC', value: 15, color: 'hsl(var(--chart-1))' }, { name: 'ST', value: 20, color: 'hsl(var(--chart-2))' }, { name: 'OBC', value: 40, color: 'hsl(var(--chart-3))' }, { name: 'General', value: 25, color: 'hsl(var(--chart-4))' },
      ],
      academicPerformanceData: [
        { grade: '1', score: 70 }, { grade: '2', score: 72 }, { grade: '3', score: 75 }, { grade: '4', score: 78 }, { grade: '5', score: 80 }, { grade: '6', score: 82 }, { grade: '7', score: 84 }, { grade: '8', score: 86 }, { grade: '9', score: 90 }, { grade: '10', score: 92 },
      ],
      attendanceData: [
        { month: 'Jan', present: 96, absent: 4 }, { month: 'Feb', present: 94, absent: 6 }, { month: 'Mar', present: 92, absent: 8 }, { month: 'Apr', present: 97, absent: 3 }, { month: 'May', present: 90, absent: 10 }, { month: 'Jun', present: 93, absent: 7 }, { month: 'Jul', present: 95, absent: 5 }, { month: 'Aug', present: 96, absent: 4 }, { month: 'Sep', present: 97, absent: 3 }, { month: 'Oct', present: 98, absent: 2 }, { month: 'Nov', present: 97, absent: 3 }, { month: 'Dec', present: 99, absent: 1 },
      ],
      passFailData: [
          { name: 'Pass', value: 91, color: 'hsl(var(--primary))' }, { name: 'Fail', value: 9, color: 'hsl(var(--destructive))' },
      ],
      teacherData: [
          { name: 'Ms. Davis', contact: '5678901234', attendance: 99 }, { name: 'Mr. Rodriguez', contact: '4567890123', attendance: 97 },
      ],
      financeData: [
          { name: 'Allocated', value: 700000, color: 'hsl(var(--primary))'}, { name: 'Spent', value: 600000, color: 'hsl(var(--accent))' },
      ],
      costBreakdown: [
        { category: 'Salaries', allocation: 350000, expenditure: 350000, status: 'Paid' }, { category: 'Infrastructure', allocation: 150000, expenditure: 100000, status: 'Paid' }, { category: 'Supplies', allocation: 100000, expenditure: 80000, status: 'Paid' }, { category: 'Utilities', allocation: 50000, expenditure: 50000, status: 'Paid' }, { category: 'Events', allocation: 50000, expenditure: 20000, status: 'Pending' },
      ],
      teacherStudentRatio: "1:20",
      vacantPositions: 3,
    },
  ];
