
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Student } from '../types';
// Correct import for GRADE_SCALE which is defined in constants.ts
import { GRADE_SCALE } from '../constants';

interface DashboardProps {
  students: Student[];
}

const Dashboard: React.FC<DashboardProps> = ({ students }) => {
  const stats = useMemo(() => {
    const totalStudents = students.length;
    const avgAttendance = students.reduce((acc, s) => acc + s.attendance, 0) / totalStudents;
    
    const subjectAverages = students[0].marks.map((subj, idx) => {
      const avg = students.reduce((acc, s) => acc + s.marks[idx].marks, 0) / totalStudents;
      return { name: subj.subjectName, average: Math.round(avg) };
    });

    const gradeDistribution = GRADE_SCALE.map(g => ({ name: g.grade, value: 0 }));
    students.forEach(s => {
      const avg = s.marks.reduce((acc, m) => acc + m.marks, 0) / s.marks.length;
      const grade = GRADE_SCALE.find(gs => avg >= gs.minPercent)?.grade || 'F';
      const gradeObj = gradeDistribution.find(d => d.name === grade);
      if (gradeObj) gradeObj.value++;
    });

    return { totalStudents, avgAttendance, subjectAverages, gradeDistribution };
  }, [students]);

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#64748b'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Total Enrolled</p>
          <p className="text-3xl font-bold mt-2 text-slate-900">{stats.totalStudents}</p>
          <div className="mt-4 text-xs text-emerald-600 font-medium">Active Semester</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Avg. Attendance</p>
          <div className="flex items-baseline space-x-2">
            <p className="text-3xl font-bold mt-2 text-slate-900">{Math.round(stats.avgAttendance)}%</p>
          </div>
          <div className="mt-4 w-full bg-slate-100 rounded-full h-1.5">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${stats.avgAttendance}%` }}></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Class GPA Range</p>
          <p className="text-3xl font-bold mt-2 text-slate-900">3.2 - 4.0</p>
          <div className="mt-4 text-xs text-blue-600 font-medium">Top Percentile: 15%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Subject Averages</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.subjectAverages}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="average" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Grade Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.gradeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
