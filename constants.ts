
import { Student, GradeScale } from './types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    rollNumber: 'CS-2023-001',
    semester: 4,
    department: 'Computer Science',
    attendance: 92,
    marks: [
      { subjectName: 'Data Structures', marks: 85, maxMarks: 100 },
      { subjectName: 'Algorithms', marks: 78, maxMarks: 100 },
      { subjectName: 'Database Systems', marks: 92, maxMarks: 100 },
      { subjectName: 'Operating Systems', marks: 88, maxMarks: 100 }
    ]
  },
  {
    id: '2',
    name: 'Bob Smith',
    rollNumber: 'CS-2023-002',
    semester: 4,
    department: 'Computer Science',
    attendance: 85,
    marks: [
      { subjectName: 'Data Structures', marks: 65, maxMarks: 100 },
      { subjectName: 'Algorithms', marks: 58, maxMarks: 100 },
      { subjectName: 'Database Systems', marks: 72, maxMarks: 100 },
      { subjectName: 'Operating Systems', marks: 68, maxMarks: 100 }
    ]
  },
  {
    id: '3',
    name: 'Charlie Davis',
    rollNumber: 'CS-2023-003',
    semester: 4,
    department: 'Computer Science',
    attendance: 78,
    marks: [
      { subjectName: 'Data Structures', marks: 95, maxMarks: 100 },
      { subjectName: 'Algorithms', marks: 98, maxMarks: 100 },
      { subjectName: 'Database Systems', marks: 89, maxMarks: 100 },
      { subjectName: 'Operating Systems', marks: 91, maxMarks: 100 }
    ]
  }
];

export const GRADE_SCALE: GradeScale[] = [
  { grade: 'A+', minPercent: 90 },
  { grade: 'A', minPercent: 80 },
  { grade: 'B', minPercent: 70 },
  { grade: 'C', minPercent: 60 },
  { grade: 'D', minPercent: 50 },
  { grade: 'F', minPercent: 0 }
];

export const SUBJECT_LIST = [
  'Data Structures',
  'Algorithms',
  'Database Systems',
  'Operating Systems'
];
