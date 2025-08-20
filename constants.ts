import { Teacher, PYQItem, Student } from "./types";

const MOCK_STUDENTS_FOR_TEACHER: Student[] = [
  {
    id: "student-1",
    name: "Alice Johnson",
    enrolmentNumber: "E12345",
    courses: [
      { id: "course-phys", name: "Quantum Physics", examDate: "2024-09-15", plan: null },
    ],
    progress: 75,
    marks: 88,
    insights: [{ id: 'ins-1', text: "Struggling with quantum tunneling concepts. Recommend supplementary videos." }],
    assignments: [
      { assignmentId: 'a1', status: 'Graded', marks: 9, remarks: "Good work, but be more detailed in your explanations." },
      { assignmentId: 'a2', status: 'Pending' },
      { assignmentId: 'a-class-1', status: 'Submitted' },
    ],
    guardianName: "David Johnson",
    guardianPhone: "1234567890",
    guardianEmail: "alice.guardian@example.com",
    atRisk: false,
    messages: [
      { id: 'm1', from: 'teacher', content: "Hi Alice, just checking in on your progress for Problem Set 3. Let me know if you need any help.", timestamp: "2024-08-12 10:30 AM", read: false },
      { id: 'm2', from: 'teacher', content: "Great work on the last assignment!", timestamp: "2024-08-10 02:00 PM", read: true },
    ],
    attendance: { present: 190, total: 200 },
    fees: { total: 5000, paid: 5000, status: 'Paid' },
  },
  {
    id: "student-2",
    name: "Bob Williams",
    enrolmentNumber: "E12345",
    courses: [
        { id: "course-chem", name: "Organic Chemistry", examDate: "2024-09-25", plan: null },
    ],
    progress: 40,
    marks: 65,
    insights: [],
    assignments: [
        { assignmentId: 'a3', status: 'Pending' },
        { assignmentId: 'a-class-1', status: 'Pending' },
    ],
    guardianName: "Sarah Williams",
    guardianPhone: "0987654321",
    guardianEmail: "bob.guardian@example.com",
    atRisk: true,
    messages: [
       { id: 'm3', from: 'teacher', content: "Bob, please make sure to submit your lab report by the deadline. We can schedule a meeting if you're facing issues.", timestamp: "2024-08-11 04:15 PM", read: true },
    ],
    attendance: { present: 160, total: 200 },
    fees: { total: 5000, paid: 2500, status: 'Pending' },
  },
  {
    id: "student-3",
    name: "Charlie Brown",
    enrolmentNumber: "E12345",
    courses: [
        { id: "course-cs", name: "Data Structures", examDate: "2024-09-05", plan: null },
    ],
    progress: 90,
    marks: 95,
    insights: [{ id: 'ins-2', text: "Excellent grasp of complex algorithms. Ready for advanced topics." }],
    assignments: [
       { assignmentId: 'a-class-1', status: 'Graded', marks: 10, remarks: "Excellent work!" },
    ],
    guardianName: "Peter Brown",
    guardianPhone: "1122334455",
    guardianEmail: "charlie.guardian@example.com",
    atRisk: false,
    messages: [],
    attendance: { present: 198, total: 200 },
    fees: { total: 5000, paid: 5000, status: 'Paid' },
  },
];

export const MOCK_TEACHER: Teacher = {
    id: "teacher-1",
    name: "Dr. Evelyn Reed",
    employeeId: "T-9876",
    students: MOCK_STUDENTS_FOR_TEACHER,
    classAssignments: [
      { id: 'a1', title: 'Problem Set 3 (Quantum)', description: 'Complete problems 1-5 from chapter 3.', dueDate: '2024-08-15', assignedTo: ['student-1'] },
      { id: 'a2', title: 'Research Paper Outline', description: 'Outline for the final research paper on wave-particle duality.', dueDate: '2024-08-20', assignedTo: ['student-1'] },
      { id: 'a3', title: 'Lab Report 2 (SN2 Reactions)', description: 'Submit the report for the SN2 reaction lab.', dueDate: '2024-08-22', assignedTo: ['student-2'] },
      { id: 'a-class-1', title: 'Mid-term Revision Questions', description: 'Complete the attached revision worksheet for all topics covered.', dueDate: '2024-08-30', assignedTo: ['all'], attachment: { name: 'revision_worksheet.pdf', type: 'application/pdf'} },
    ],
    masterPlans: [],
    courses: [
        { id: 'course-phys', name: 'Quantum Physics', startDate: '2024-08-01', endDate: '2024-12-15', examDate: '2024-12-10' },
        { id: 'course-chem', name: 'Organic Chemistry', startDate: '2024-08-01', endDate: '2024-12-15', examDate: '2024-12-12' },
        { id: 'course-cs', name: 'Data Structures', startDate: '2024-08-15', endDate: '2024-11-30', examDate: '2024-11-28' },
    ],
    attendance: { present: 188, total: 200 },
    feedbackRating: 4.8,
    salary: { amount: 75000, lastPaidDate: '2024-07-31' },
};

// In a real app, this would be fetched
export const MOCK_TEACHERS_LIST: Teacher[] = [
    MOCK_TEACHER, 
    { 
        ...MOCK_TEACHER, 
        id: 'teacher-2', 
        name: 'Dr. Alan Grant',
        employeeId: 'T-9877',
        feedbackRating: 4.5,
        students: MOCK_TEACHER.students.slice(0, 2).map(s => ({...s, progress: s.progress - 10})), // Slightly different data
        attendance: {present: 195, total: 200},
        salary: { amount: 72000, lastPaidDate: '2024-07-31' },
    }
];

export const MOCK_PYQ_PAPERS: PYQItem[] = [
    { id: 'pyq_phy_1', name: 'Quantum Physics PYQs (2018-2023)', price: 49 },
    { id: 'pyq_chem_1', name: 'Organic Chemistry PYQs (2018-2023)', price: 49 },
    { id: 'pyq_math_1', name: 'Linear Algebra PYQs (2020-2023)', price: 49 },
    { id: 'pyq_cs_1', name: 'Data Structures PYQs (2019-2023)', price: 49 },
];


// Mock student data for the standalone student dashboard
export const MOCK_STUDENT_COURSES = [];

// Mock database of registered users for signup validation
export const MOCK_REGISTERED_EMAILS = ["student@example.com", "alice.guardian@example.com", "bob.guardian@example.com", "charlie.guardian@example.com"];
