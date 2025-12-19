
export interface SubjectMarks {
  subjectName: string;
  marks: number;
  maxMarks: number;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  semester: number;
  department: string;
  marks: SubjectMarks[];
  attendance: number;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  STUDENTS = 'STUDENTS',
  MARKS_UPDATE = 'MARKS_UPDATE',
  AI_INSIGHTS = 'AI_INSIGHTS'
}

export interface GradeScale {
  grade: string;
  minPercent: number;
}
