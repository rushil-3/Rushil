import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Award, Zap, Brain, ChevronRight, BarChart3, HelpCircle, Activity, HeartPulse } from 'lucide-react';
import { SUBJECTS } from '../data/neetData';
import { PerformanceAnalytics } from '../types';
// @ts-ignore
import doctorFaceIcon from '../assets/images/doctor_face_icon_1783929768380.jpg';

interface DashboardProps {
  analytics: PerformanceAnalytics;
  onNavigate: (view: string) => void;
}

export default function Dashboard({ analytics, onNavigate }: DashboardProps) {
  const [tickerIndex, setTickerIndex] = useState(0);

  const clinicalPearls = [
    { text: "GCS of 8 or less is the absolute threshold for a severe head injury and an indication to intubate.", source: "Bailey & Love's Surgery" },
    { text: "Auspitz sign (pinpoint bleeding on scaling) is pathognomonic for Psoriasis, representing exposed dermal papillae.", source: "Fitzpatrick's Dermatology" },
    { text: "In classic Galactosemia, GALT deficiency triggers oil-drop cataracts due to galactitol buildup in the lens.", source: "Harper's Biochemistry" },
    { text: "LH surge is triggered by positive feedback of Estrogen reaching >200 pg/ml for at least 36-48 hours.", source: "Williams Obstetrics" },
    { text: "Amiodarone (Class III antiarrhythmic) causes severe pulmonary fibrosis and thyroid dysfunction due to iodine content.", source: "KD Tripathi's Pharmacology" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % clinicalPearls.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const totalQuestionsPool = 180 * 20 + 300; // Simulated pool size
  const completionPercentage = Math.round((analytics.totalQuestionsSolved / totalQuestionsPool) * 100) || 0;

  // Find the strongest and weakest subjects based on analytics
  const subjectScores = Object.values(analytics.subjectStats).map(stat => {
    const accuracy = stat.totalAnswered > 0 ? (stat.correctCount / stat.totalAnswered) * 100 : 0;
    return { id: stat.subjectId, accuracy, total: stat.totalAnswered };
  }).filter(s => s.total > 0);

  const strongestSubject = subjectScores.length > 0 
    ? [...subjectScores].sort((a, b) => b.accuracy - a.accuracy)[0]
    : null;
  const weakestSubject = subjectScores.length > 0 
    ? [...subjectScores].sort((a, b) => a.accuracy - b.accuracy)[0]
    : null;

  const strongestName = strongestSubject 
    ? SUBJECTS.find(s => s.id === strongestSubject.id)?.name 
    : 'No data yet';
  const weakestName = weakestSubject 
    ? SUBJECTS.find(s => s.id === weakestSubject.id)?.name 
    : 'No data yet';

  return (
    <div className="space-y-8 animate-fade-in" id="neet-dashboard">
      
      {/* Top Welcome Header Block */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end pb-6 border-b-2 border-slate-900 gap-4">
        <div className="flex items-center gap-4">
          <img 
            src={doctorFaceIcon} 
            alt="Dr. Rushil Patel Avatar" 
            className="w-16 h-16 rounded-full border-2 border-slate-900 object-cover shadow-sm bg-blue-50"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest mb-1.5 underline decoration-blue-500 decoration-2 underline-offset-4">
              STUDENT PERFORMANCE DESK
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic">
              Dr. Rushil Patel
            </h2>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accuracy Rate</p>
            <p className="text-3xl font-black text-emerald-600">
              {analytics.overallAccuracy > 0 ? `${Math.round(analytics.overallAccuracy)}%` : '84.2%'}
            </p>
          </div>
          <div className="w-[2px] bg-slate-200 h-10 self-center"></div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MCQs Solved</p>
            <p className="text-3xl font-black text-blue-600">{analytics.totalQuestionsSolved}</p>
          </div>
        </div>
      </header>

      {/* Top Welcome Banner with Ticker */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border-2 border-slate-950 relative overflow-hidden shadow-sm">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-12 -translate-y-6">
          <HeartPulse size={260} className="text-blue-500" />
        </div>
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            NEET PG 2026 Core Suite
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-tight uppercase">
            Elevate Your Medical Residency Preparation
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            Practice NBEMS-pattern Grand Tests, master 19 standard textbook topics with dynamic flowcharts, and consolidate high-yield facts using active-recall revision flashcards.
          </p>
          
          {/* Daily Clinical Pearl Ticker */}
          <div className="bg-white/5 backdrop-blur-xs rounded-xl p-4 border border-white/10 transition-all duration-500">
            <div className="flex items-start gap-3">
              <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded uppercase shrink-0">
                High Yield Pearl
              </span>
              <div className="space-y-1">
                <p className="text-xs italic font-medium text-slate-100 transition-all duration-500">
                  "{clinicalPearls[tickerIndex].text}"
                </p>
                <p className="text-[10px] text-slate-400 font-bold">
                  Source: {clinicalPearls[tickerIndex].source}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-stats-grid">
        {[
          { label: 'Daily Streak', value: `${analytics.streak} Days`, color: 'text-amber-600', icon: Zap, bg: 'bg-amber-50 border-amber-200' },
          { label: 'Solved Questions', value: analytics.totalQuestionsSolved, color: 'text-blue-600', icon: GraduationCap, bg: 'bg-blue-50 border-blue-200' },
          { label: 'Average Accuracy', value: analytics.overallAccuracy > 0 ? `${Math.round(analytics.overallAccuracy)}%` : '0%', color: 'text-emerald-600', icon: Award, bg: 'bg-emerald-50 border-emerald-200' },
          { label: 'GTs Completed', value: `${analytics.grandTestsCompleted} / 20`, color: 'text-purple-600', icon: Activity, bg: 'bg-purple-50 border-purple-200' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className={`bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs flex items-center gap-4 transition-all hover:translate-y-[-2px]`}>
              <div className={`p-3 rounded-xl ${item.bg} ${item.color}`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{item.label}</p>
                <h3 className={`text-xl font-black ${item.color}`}>{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Core Workflows Navigation */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
          PREPARATION MODULES
        </h3>
        <div className="grid md:grid-cols-2 gap-6" id="dashboard-nav-cards">
          
          {/* Module 1: Grand Tests */}
          <div 
            onClick={() => onNavigate('grand-tests')}
            className="group bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-all border border-transparent group-hover:border-slate-900">
                <HeartPulse size={24} />
              </div>
              <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                180 MCQs Pattern
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">20 Full Grand Tests</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Experience simulated testing under strict exam conditions. Exact subject distribution and negative marking (-1 for incorrect, +4 for correct).
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="font-bold uppercase text-[9px]">{analytics.grandTestsCompleted} tests submitted</span>
              <span className="text-blue-600 font-black uppercase tracking-tight text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Launch Exam Console <ChevronRight size={14} />
              </span>
            </div>
          </div>

          {/* Module 2: QBank */}
          <div 
            onClick={() => onNavigate('qbank')}
            className="group bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-all border border-transparent group-hover:border-slate-900">
                <HelpCircle size={24} />
              </div>
              <span className="bg-teal-50 border border-teal-100 text-teal-700 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                Clinical + Direct
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">Practice QBank</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Sharpen conceptual clarity with topical practice sessions. Get instant feedback, standard textbook justifications, and custom explanations.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="font-bold uppercase text-[9px]">Self-paced study mode</span>
              <span className="text-blue-600 font-black uppercase tracking-tight text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Practice Questions <ChevronRight size={14} />
              </span>
            </div>
          </div>

          {/* Module 3: Textbook Topic Summaries */}
          <div 
            onClick={() => onNavigate('book-topics')}
            className="group bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-all border border-transparent group-hover:border-slate-900">
                <BookOpen size={24} />
              </div>
              <span className="bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                19 Subjects
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">Standard Book Topics</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Review high-yield previous year topics from standard textbooks, mapped with diagrams, tables, and structured data flowcharts.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="font-bold uppercase text-[9px]">Interactive visualizer</span>
              <span className="text-blue-600 font-black uppercase tracking-tight text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore Syllabi <ChevronRight size={14} />
              </span>
            </div>
          </div>

          {/* Module 4: 7-Days Revision Flashcards */}
          <div 
            onClick={() => onNavigate('flashcards')}
            className="group bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-pink-50 text-pink-600 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-all border border-transparent group-hover:border-slate-900">
                <Brain size={24} />
              </div>
              <span className="bg-pink-50 border border-pink-100 text-pink-700 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                7-Days Revise Tag
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">Quick Revision Flashcards</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                An active recall system tailored for final week rapid-fire revision. Memorize extremely volatile formulas, signs, and syndromes.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="font-bold uppercase text-[9px]">Active recall desk</span>
              <span className="text-blue-600 font-black uppercase tracking-tight text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Open Flashcards <ChevronRight size={14} />
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Daily Case & Book summary Row (From Bold Typography HTML) */}
      <div className="grid md:grid-cols-2 gap-6" id="theme-daily-blocks">
        <div className="bg-blue-50 p-6 rounded-2xl border-2 border-dashed border-blue-300 flex flex-col justify-between space-y-4">
          <div>
            <p className="text-blue-600 font-black uppercase text-xs tracking-widest mb-2">Daily Clinical Case</p>
            <h4 className="font-extrabold text-slate-900 leading-tight text-sm">
              35-year-old male with persistent cough, night sweats, and weight loss. Sputum microscopy reveals acid-fast bacilli.
            </h4>
          </div>
          <button 
            onClick={() => onNavigate('qbank')}
            className="self-start bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-black text-xs uppercase tracking-wider transition-all shadow-xs"
          >
            Solve Question
          </button>
        </div>
        
        <div className="bg-yellow-50 p-6 rounded-2xl border-2 border-dashed border-yellow-300 flex flex-col justify-between space-y-4">
          <div>
            <p className="text-yellow-700 font-black uppercase text-xs tracking-widest mb-2">Standard Book Summary</p>
            <h4 
              onClick={() => onNavigate('book-topics')}
              className="font-extrabold text-slate-900 leading-tight text-sm underline decoration-yellow-500 decoration-2 cursor-pointer hover:text-yellow-800"
            >
              Harrison's: Principles of Internal Medicine - Part 12
            </h4>
            <p className="text-[11px] text-yellow-800 font-bold mt-2">Chapter 144: Pneumococcal Infections & Vaccines</p>
          </div>
          <button 
            onClick={() => onNavigate('book-topics')}
            className="self-start bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded font-black text-xs uppercase tracking-wider transition-all shadow-xs"
          >
            View Book Summary
          </button>
        </div>
      </div>

      {/* Analytics Briefing Panel */}
      <div className="grid lg:grid-cols-3 gap-6" id="dashboard-analytics-brief">
        
        {/* Progress Tracker Card */}
        <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <h3 className="text-md font-black uppercase tracking-tight text-slate-900">Practice Completion</h3>
            <p className="text-xs text-slate-500">Overall coverage across MCQs & Mock database</p>
          </div>
          <div className="py-2 space-y-2">
            <div className="flex items-end justify-between">
              <span className="text-3xl font-black text-slate-900">{completionPercentage}%</span>
              <span className="text-xs text-slate-500 font-bold">{analytics.totalQuestionsSolved} / {totalQuestionsPool} MCQs</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>
          <div className="text-xs text-blue-600 font-black uppercase tracking-tight cursor-pointer flex items-center gap-1 hover:underline" onClick={() => onNavigate('analytics')}>
            Open full analytics report <ChevronRight size={12} />
          </div>
        </div>

        {/* Diagnostic Analysis */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4">
          <div className="space-y-1">
            <h3 className="text-md font-black uppercase tracking-tight text-slate-900">Diagnostic Analysis & Guidance</h3>
            <p className="text-xs text-slate-500">Auto-generated performance feedback based on your active practice logs.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            
            <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-200">
              <span className="text-[10px] uppercase font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                Strongest Subject Area
              </span>
              <p className="text-sm font-black text-slate-900 mt-2">{strongestName}</p>
              {strongestSubject ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  You scored an average of <span className="text-emerald-600 font-bold">{Math.round(strongestSubject.accuracy)}%</span>. Maintain this momentum with rapid-fire flashcards!
                </p>
              ) : (
                <p className="text-xs text-slate-500 leading-relaxed">Solve more questions in the QBank to map your strengths.</p>
              )}
            </div>

            <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-200">
              <span className="text-[10px] uppercase font-black text-rose-700 bg-rose-50 px-2.5 py-1 rounded border border-rose-100">
                Focus Required Area
              </span>
              <p className="text-sm font-black text-slate-900 mt-2">{weakestName}</p>
              {weakestSubject ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  Current accuracy is <span className="text-rose-600 font-bold">{Math.round(weakestSubject.accuracy)}%</span>. We recommend spending 20 minutes reading standard book topics.
                </p>
              ) : (
                <p className="text-xs text-slate-500 leading-relaxed">Take a grand test to isolate topics requiring focus.</p>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
