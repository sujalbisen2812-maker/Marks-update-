
import React, { useState } from 'react';
import { Student } from '../types';
import { analyzeStudentPerformance } from '../services/geminiService';

interface AIInsightsProps {
  students: Student[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ students }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    const student = students.find(s => s.id === selectedStudentId);
    if (!student) return;

    setLoading(true);
    setAnalysis('');
    const result = await analyzeStudentPerformance(student);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">AI Performance Analysis</h2>
        <div className="flex gap-4">
          <select 
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="flex-1 border border-slate-200 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a student to analyze...</option>
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
            ))}
          </select>
          <button 
            onClick={handleAnalyze}
            disabled={!selectedStudentId || loading}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 disabled:bg-slate-300 transition-all flex items-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : 'Generate Analysis'}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
          <div className="prose prose-slate max-w-none">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mr-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 m-0">Performance Insights Report</h3>
            </div>
            <div className="whitespace-pre-wrap text-slate-700 leading-relaxed font-normal">
              {analysis}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
