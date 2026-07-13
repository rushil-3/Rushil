import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';
import { Activity, Award, TrendingUp, CheckCircle, Zap, ShieldAlert, HeartPulse, ChevronRight } from 'lucide-react';
import { SUBJECTS } from '../data/neetData';
import { PerformanceAnalytics } from '../types';

interface AnalyticsTrackerProps {
  analytics: PerformanceAnalytics;
  onNavigate: (view: string) => void;
}

export default function AnalyticsTracker({ analytics, onNavigate }: AnalyticsTrackerProps) {
  
  // Prepare data for subject performance charts
  const subjectChartData = SUBJECTS.map((sub) => {
    const stat = analytics.subjectStats[sub.id];
    const total = stat?.totalAnswered || 0;
    const correct = stat?.correctCount || 0;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    return {
      name: sub.name,
      accuracy,
      total,
      shortName: sub.name.substring(0, 8) + '...',
    };
  });

  // Prepare score history data
  const scoreHistoryData = analytics.grandTestScores.map((score, i) => ({
    name: `GT ${score.testId.replace('gt-', '')}`,
    score: score.score,
    date: score.date,
  }));

  // Dummy score trend data if empty, for professional visual feedback
  const fallbackScoreTrend = [
    { name: 'Mock 1', score: 280 },
    { name: 'Mock 2', score: 320 },
    { name: 'Mock 3', score: 410 },
    { name: 'Mock 4', score: 480 },
    { name: 'Mock 5', score: 560 },
  ];

  const trendData = scoreHistoryData.length > 0 ? scoreHistoryData : fallbackScoreTrend;

  // Calculate subject categories aggregate accuracy
  const getCategoryStats = (category: 'Pre-Clinical' | 'Para-Clinical' | 'Clinical') => {
    const categorySubs = SUBJECTS.filter((s) => s.category === category);
    let total = 0;
    let correct = 0;

    categorySubs.forEach((sub) => {
      const stat = analytics.subjectStats[sub.id];
      if (stat) {
        total += stat.totalAnswered;
        correct += stat.correctCount;
      }
    });

    return total > 0 ? Math.round((correct / total) * 100) : 0;
  };

  const preClinicalAccuracy = getCategoryStats('Pre-Clinical');
  const paraClinicalAccuracy = getCategoryStats('Para-Clinical');
  const clinicalAccuracy = getCategoryStats('Clinical');

  return (
    <div className="space-y-8 animate-fade-in" id="neet-analytics">
      {/* Analytics Header */}
      <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="bg-blue-100 border border-blue-300 text-blue-800 text-[10px] font-black px-2.5 py-1 rounded uppercase flex items-center gap-1 w-fit tracking-wider">
            <Activity size={12} /> Performance Report
          </span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">Diagnostic Performance Analytics</h1>
          <p className="text-xs text-slate-500 font-bold">
            Review detailed metrics across Completed Mock Tests, Subject Strengths, and Study Recommendations.
          </p>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-xs transition-all self-start md:self-auto"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="analytics-summary-cards">
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-1">
          <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Total Solved</p>
          <h3 className="text-2xl font-black text-slate-900">{analytics.totalQuestionsSolved} MCQs</h3>
          <p className="text-[10px] text-slate-400 font-medium uppercase">Practice & exams</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-1">
          <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Overall Accuracy</p>
          <h3 className="text-2xl font-black text-blue-600">
            {analytics.overallAccuracy > 0 ? `${Math.round(analytics.overallAccuracy)}%` : '0%'}
          </h3>
          <p className="text-[10px] text-slate-400 font-medium uppercase">Correct answer ratio</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-1">
          <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Completed Mocks</p>
          <h3 className="text-2xl font-black text-emerald-600">{analytics.grandTestsCompleted} / 20</h3>
          <p className="text-[10px] text-slate-400 font-medium uppercase">180-MCQ exams submitted</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-1">
          <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Est Percentile</p>
          <h3 className="text-2xl font-black text-purple-600">
            {analytics.overallAccuracy > 0 ? `${Math.min(99.8, Math.round(analytics.overallAccuracy * 1.1 + 10))}` : '0'}th
          </h3>
          <p className="text-[10px] text-slate-400 font-medium uppercase">Simulated ranking vs. peers</p>
        </div>
      </div>

      {/* High-Level Visual Charts section */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart 1: Grand Test score progression */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3">
            <div className="space-y-0.5">
              <h3 className="font-black text-slate-900 text-sm uppercase">Grand Test Score Progression</h3>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">NEET PG Score Trend (Max Score: 720)</p>
            </div>
            {analytics.grandTestScores.length === 0 && (
              <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-2 py-0.5 rounded border border-amber-300 uppercase tracking-wider">
                Demo Trend Shown
              </span>
            )}
          </div>

          <div className="h-64" id="score-progression-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748b', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 720]} tick={{ fontSize: 9, fill: '#64748b', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#scoreColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Analysis & Target Areas */}
        <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-6">
          <h3 className="font-black text-slate-900 text-xs tracking-widest uppercase border-b-2 border-slate-100 pb-3">Curriculum Section Strength</h3>

          <div className="space-y-4" id="curriculum-sections-analytics">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-black text-slate-800 uppercase tracking-tight">
                <span>Pre-Clinical (Anat, Phys, Biochem)</span>
                <span>{preClinicalAccuracy}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${preClinicalAccuracy}%` }}></div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-black text-slate-800 uppercase tracking-tight">
                <span>Para-Clinical (Path, Micro, Pharma, FMT, PSM)</span>
                <span>{paraClinicalAccuracy}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                <div className="bg-teal-500 h-full rounded-full transition-all duration-500" style={{ width: `${paraClinicalAccuracy}%` }}></div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-black text-slate-800 uppercase tracking-tight">
                <span>Clinical Sciences (Med, Surg, OBG, Peds)</span>
                <span>{clinicalAccuracy}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                <div className="bg-rose-500 h-full rounded-full transition-all duration-500" style={{ width: `${clinicalAccuracy}%` }}></div>
              </div>
            </div>
          </div>

          {/* Quick clinical recommendations panel */}
          <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-xl space-y-2">
            <h4 className="text-[10px] font-black uppercase text-slate-900 flex items-center gap-1 tracking-wider">
              <Zap size={12} className="text-blue-600 animate-bounce" /> Strategic Recommendation
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
              Based on curriculum mapping, focus on increasing your <strong className="text-blue-600">Clinical Sciences</strong> accuracy. Clinical cases represent 50%+ of NEET PG weightage and often contain standard book signs like GCS scoring or Beck's triad.
            </p>
          </div>
        </div>
      </div>

      {/* Subject-wise Accuracy bar chart */}
      <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4">
        <h3 className="font-black text-slate-900 text-xs tracking-widest uppercase border-b-2 border-slate-100 pb-3">19 Subjects Accuracy Mapping</h3>
        
        {analytics.totalQuestionsSolved > 0 ? (
          <div className="h-72" id="subject-accuracy-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="shortName" tick={{ fontSize: 9, fill: '#64748b', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#64748b', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none', fontWeight: 'bold' }}
                />
                <Bar dataKey="accuracy" radius={[4, 4, 0, 0]}>
                  {subjectChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.accuracy >= 70 ? '#10b981' : entry.accuracy >= 50 ? '#2563eb' : '#ef4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="p-8 text-center space-y-4">
            <Award size={48} className="mx-auto text-slate-400 animate-bounce" />
            <div className="space-y-1">
              <h4 className="font-black text-slate-900 uppercase">Your Accuracy Map is Ready</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                Once you solve practice questions in the QBank or attempt a grand test, your 19-subject accuracy blueprint will render dynamically.
              </p>
            </div>
            <button
              onClick={() => onNavigate('qbank')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-950 shadow-xs transition-all"
            >
              Solve QBank Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
