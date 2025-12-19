
import React, { useState, useEffect } from 'react';
import { Student, SubjectMarks } from '../types';
import { SUBJECT_LIST } from '../constants';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: Student) => void;
  editingStudent?: Student | null;
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ isOpen, onClose, onSave, editingStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    department: 'Computer Science',
    semester: 4,
    attendance: 0,
  });

  const [marks, setMarks] = useState<SubjectMarks[]>(
    SUBJECT_LIST.map(name => ({ subjectName: name, marks: 0, maxMarks: 100 }))
  );

  // Initialize form when modal opens or editingStudent changes
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        rollNumber: editingStudent.rollNumber,
        department: editingStudent.department,
        semester: editingStudent.semester,
        attendance: editingStudent.attendance,
      });
      setMarks([...editingStudent.marks]);
    } else {
      setFormData({ name: '', rollNumber: '', department: 'Computer Science', semester: 4, attendance: 0 });
      setMarks(SUBJECT_LIST.map(name => ({ subjectName: name, marks: 0, maxMarks: 100 })));
    }
  }, [editingStudent, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const studentData: Student = {
      id: editingStudent ? editingStudent.id : crypto.randomUUID(),
      ...formData,
      marks: [...marks],
    };

    onSave(studentData);
    onClose();
  };

  const handleMarkChange = (index: number, value: string) => {
    const newMarks = [...marks];
    newMarks[index].marks = Math.min(100, Math.max(0, parseInt(value) || 0));
    setMarks(newMarks);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {editingStudent ? 'Edit Student Profile' : 'Add New Student'}
            </h2>
            <p className="text-sm text-slate-500">
              {editingStudent ? 'Update existing academic records.' : 'Create a new academic profile for the current semester.'}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <input
                required
                type="text"
                placeholder="e.g. John Smith"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Roll Number</label>
              <input
                required
                type="text"
                placeholder="e.g. CS-2024-042"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.rollNumber}
                onChange={e => setFormData({ ...formData, rollNumber: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Department</label>
              <select
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value })}
              >
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Mechanical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Attendance %</label>
              <input
                type="number"
                min="0"
                max="100"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.attendance}
                onChange={e => setFormData({ ...formData, attendance: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Initial Marks</h3>
            <div className="grid grid-cols-2 gap-4">
              {marks.map((m, idx) => (
                <div key={m.subjectName} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-sm font-medium text-slate-600">{m.subjectName}</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="0"
                    className="w-16 px-2 py-1 bg-white border border-slate-200 rounded text-center text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                    value={m.marks}
                    onChange={e => handleMarkChange(idx, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-200 transition-all transform active:scale-95"
            >
              {editingStudent ? 'Update Profile' : 'Register Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
