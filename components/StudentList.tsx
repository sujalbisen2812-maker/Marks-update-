
import React, { useState, useMemo } from 'react';
import { Student } from '../types';

interface StudentListProps {
  students: Student[];
  onDelete: (id: string) => void;
  onDeleteMultiple: (ids: string[]) => void;
  onEdit: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onDelete, onDeleteMultiple, onEdit }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const getAverage = (marks: any[]) => {
    if (marks.length === 0) return 0;
    return Math.round(marks.reduce((acc, m) => acc + m.marks, 0) / marks.length);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === students.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(students.map((s) => s.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    onDeleteMultiple(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  const isAllSelected = students.length > 0 && selectedIds.size === students.length;

  return (
    <div className="space-y-4">
      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between bg-blue-50 border border-blue-100 px-6 py-3 rounded-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center text-blue-700 font-medium">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {selectedIds.size} student{selectedIds.size > 1 ? 's' : ''} selected
          </div>
          <button
            onClick={handleBulkDelete}
            className="px-4 py-1.5 bg-rose-600 text-white text-sm font-bold rounded-lg hover:bg-rose-700 transition-colors shadow-sm"
          >
            Delete Selected
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 w-10">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
                    checked={isAllSelected}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-500 uppercase">Student Info</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Department</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Attendance</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Avg. Score</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => {
                const avg = getAverage(student.marks);
                const isSelected = selectedIds.has(student.id);
                return (
                  <tr key={student.id} className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50/30' : ''}`}>
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={isSelected}
                        onChange={() => toggleSelect(student.id)}
                      />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                          {student.name.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-semibold text-slate-900">{student.name}</p>
                          <p className="text-xs text-slate-500">{student.rollNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{student.department}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5 w-24">
                          <div 
                            className={`h-1.5 rounded-full ${student.attendance > 85 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                            style={{ width: `${student.attendance}%` }}
                          ></div>
                        </div>
                        <span className="ml-3 text-xs font-medium text-slate-700">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        avg >= 80 ? 'bg-emerald-100 text-emerald-700' :
                        avg >= 60 ? 'bg-blue-100 text-blue-700' :
                        'bg-rose-100 text-rose-700'
                      }`}>
                        {avg}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => onEdit(student)}
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => onDelete(student.id)}
                          className="text-slate-400 hover:text-rose-600 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentList;
