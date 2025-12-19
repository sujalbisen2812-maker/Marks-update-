
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import MarksEditor from './components/MarksEditor';
import AIInsights from './components/AIInsights';
import AddStudentModal from './components/AddStudentModal';
import { Student, View, SubjectMarks } from './types';
import { INITIAL_STUDENTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('edumark_students');
    if (saved) {
      setStudents(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('edumark_students', JSON.stringify(students));
  }, [students]);

  // Memoized filtered students based on search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    const query = searchQuery.toLowerCase();
    return students.filter(
      s => 
        s.name.toLowerCase().includes(query) || 
        s.rollNumber.toLowerCase().includes(query) ||
        s.department.toLowerCase().includes(query)
    );
  }, [students, searchQuery]);

  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleDeleteMultipleStudents = (ids: string[]) => {
    if (window.confirm(`Are you sure you want to delete ${ids.length} student records?`)) {
      setStudents(prev => prev.filter(s => !ids.includes(s.id)));
    }
  };

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (student: Student) => {
    setEditingStudent(student);
    setIsAddModalOpen(true);
  };

  const handleSaveStudent = (student: Student) => {
    if (editingStudent) {
      // Update existing
      setStudents(prev => prev.map(s => s.id === student.id ? student : s));
    } else {
      // Add new
      setStudents(prev => [student, ...prev]);
    }
    setEditingStudent(null);
  };

  const handleUpdateMarks = (studentId: string, updatedMarks: SubjectMarks[]) => {
    setStudents(prev => prev.map(s => 
      s.id === studentId ? { ...s, marks: updatedMarks } : s
    ));
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard students={filteredStudents} />;
      case View.STUDENTS:
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Student Directory</h2>
              <button 
                onClick={handleOpenAddModal}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center shadow-lg shadow-blue-100"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add New Student
              </button>
            </div>
            {filteredStudents.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-100 p-12 text-center">
                <p className="text-slate-500">No students found matching "{searchQuery}"</p>
              </div>
            ) : (
              <StudentList 
                students={filteredStudents} 
                onDelete={handleDeleteStudent} 
                onDeleteMultiple={handleDeleteMultipleStudents}
                onEdit={handleOpenEditModal} 
              />
            )}
          </div>
        );
      case View.MARKS_UPDATE:
        return (
          <div className="space-y-6">
             <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Marks Management</h2>
            </div>
            {filteredStudents.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-100 p-12 text-center">
                <p className="text-slate-500">No students found matching "{searchQuery}"</p>
              </div>
            ) : (
              <MarksEditor students={filteredStudents} onMarksUpdate={handleUpdateMarks} />
            )}
          </div>
        );
      case View.AI_INSIGHTS:
        return <AIInsights students={filteredStudents} />;
      default:
        return <Dashboard students={filteredStudents} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="ml-64 flex-1 p-8">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Section A - 2024</h2>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
              {currentView.replace('_', ' ')}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search by name, roll or dept..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 shadow-sm transition-all"
              />
              <svg className="w-4 h-4 absolute left-3 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <button className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 relative transition-colors shadow-sm">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>

      <AddStudentModal 
        isOpen={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingStudent(null);
        }} 
        onSave={handleSaveStudent} 
        editingStudent={editingStudent}
      />
    </div>
  );
};

export default App;
