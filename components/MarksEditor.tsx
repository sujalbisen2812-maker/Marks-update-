
import React from 'react';
import { Student, SubjectMarks } from '../types';

interface MarksEditorProps {
  students: Student[];
  onMarksUpdate: (studentId: string, updatedMarks: SubjectMarks[]) => void;
}

const MarksEditor: React.FC<MarksEditorProps> = ({ students, onMarksUpdate }) => {
  const handleInputChange = (studentId: string, subjectName: string, value: string) => {
    const numValue = Math.min(100, Math.max(0, parseInt(value) || 0));
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newMarks = student.marks.map(m => 
      m.subjectName === subjectName ? { ...m, marks: numValue } : m
    );
    
    onMarksUpdate(studentId, newMarks);
  };

  const subjects = students[0]?.marks.map(m => m.subjectName) || [];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-blue-600">Batch Marks Entry</h2>
        <div className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tighter">
          Semester 4 • 2024
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase sticky left-0 bg-slate-50">Student</th>
              {subjects.map(subj => (
                <th key={subj} className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-center">{subj}</th>
              ))}
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-center">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((student) => {
              const total = student.marks.reduce((acc, m) => acc + m.marks, 0);
              return (
                <tr key={student.id}>
                  <td className="px-6 py-4 sticky left-0 bg-white border-r border-slate-100">
                    <p className="text-sm font-medium text-slate-900">{student.name}</p>
                    <p className="text-[10px] text-slate-500">{student.rollNumber}</p>
                  </td>
                  {student.marks.map(m => (
                    <td key={m.subjectName} className="px-6 py-4 text-center">
                      <input 
                        type="number"
                        value={m.marks}
                        onChange={(e) => handleInputChange(student.id, m.subjectName, e.target.value)}
                        className="w-16 h-10 text-center border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        min="0"
                        max="100"
                      />
                    </td>
                  ))}
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-bold text-slate-900">{total}</span>
                    <span className="text-xs text-slate-400"> / 400</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarksEditor;
