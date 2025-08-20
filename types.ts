export enum AppView {
  LANDING = 'landing',
  STUDENT_DASHBOARD = 'student_dashboard',
  TEACHER_DASHBOARD = 'teacher_dashboard',
  OWNER_DASHBOARD = 'owner_dashboard',
}

export interface Task {
  day: number;
  title: string;
  topics: string[];
  completed: boolean;
}

export interface StudyPlan {
  id: string;
  courseName: string;
  tasks: Task[];
  motivation: string;
}

export interface Course {
  id: string;
  name: string;
  plan: StudyPlan | null;
  file?: File;
  content?: string;
  examDate: string;
}

export interface PYQItem {
  id: string;
  name: string;
  price: number;
}

export type AssignmentStatus = 'Pending' | 'Submitted' | 'Graded';

export interface StudentAssignment {
    assignmentId: string;
    status: AssignmentStatus;
    marks?: number;
    remarks?: string;
}

export interface Message {
  id: string;
  from: 'teacher';
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Insight {
  id: string;
  text: string;
}

export interface Student {
  id: string;
  name: string;
  enrolmentNumber: string;
  courses: Course[];
  progress: number; // Percentage
  marks: number; // Overall marks/score
  insights: Insight[];
  assignments: StudentAssignment[];
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  atRisk?: boolean;
  messages: Message[];
  attendance: { present: number; total: number };
  fees: {
    total: number;
    paid: number;
    status: 'Paid' | 'Pending';
  };
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  assignedTo: string[]; // Array of student IDs, or ['all']
  attachment?: { name: string; type: string };
}

export interface TeacherCourse {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    examDate: string;
}

export interface Teacher {
  id:string;
  name: string;
  employeeId: string;
  students: Student[];
  classAssignments: Assignment[];
  masterPlans: StudyPlan[];
  courses: TeacherCourse[];
  attendance: { present: number; total: number };
  feedbackRating: number;
  salary: {
    amount: number; // per month
    lastPaidDate: string;
  };
}
