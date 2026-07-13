import React, { useState, useEffect } from 'react';
import { HeartPulse, BookOpen, GraduationCap, Brain, BarChart3, HelpCircle, Flame, Calendar } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SubjectReview from './components/SubjectReview';
import QuestionBank from './components/QuestionBank';
import GrandTests from './components/GrandTests';
import Flashcards from './components/Flashcards';
import AnalyticsTracker from './components/AnalyticsTracker';
import { PerformanceAnalytics } from './types';
// @ts-ignore
import doctorFaceIcon from './assets/images/doctor_face_icon_1783929768380.jpg';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [analytics, setAnalytics] = useState<PerformanceAnalytics>({
    overallAccuracy: 0,
    grandTestsCompleted: 0,
    totalQuestionsSolved: 0,
    subjectStats: {},
    streak: 1,
    lastActiveDate: '',
    grandTestScores: [],
  });

  // Load state and run streak logic on boot
  useEffect(() => {
    const saved = localStorage.getItem('neet_analytics_v1');
    const todayStr = new Date().toISOString().split('T')[0];

    if (saved) {
      try {
        const parsed: PerformanceAnalytics = JSON.parse(saved);
        
        // Streak counter tracking
        let activeStreak = parsed.streak || 1;
        if (parsed.lastActiveDate) {
          const lastDate = new Date(parsed.lastActiveDate);
          const today = new Date(todayStr);
          const diffTime = Math.abs(today.getTime() - lastDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays === 1) {
            activeStreak += 1; // Successive day
          } else if (diffDays > 1) {
            activeStreak = 1; // Streak broken
          }
        }

        const updated = {
          ...parsed,
          streak: activeStreak,
          lastActiveDate: todayStr,
        };
        setAnalytics(updated);
        localStorage.setItem('neet_analytics_v1', JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to parse analytics, seeding fallback", e);
      }
    } else {
      const initial: PerformanceAnalytics = {
        overallAccuracy: 0,
        grandTestsCompleted: 0,
        totalQuestionsSolved: 0,
        subjectStats: {},
        streak: 1,
        lastActiveDate: todayStr,
        grandTestScores: [],
      };
      setAnalytics(initial);
      localStorage.setItem('neet_analytics_v1', JSON.stringify(initial));
    }
  }, []);

  // Update dynamic accuracy based on current subject logs
  const calculateAccuracy = (stats: typeof analytics.subjectStats) => {
    let total = 0;
    let correct = 0;
    Object.values(stats).forEach((s: any) => {
      total += s.totalAnswered;
      correct += s.correctCount;
    });
    return total > 0 ? (correct / total) * 100 : 0;
  };

  // Record an answer from QBank
  const handleRecordAnswer = (subjectId: string, isCorrect: boolean) => {
    setAnalytics(prev => {
      const updatedStats = { ...prev.subjectStats };
      const currentSub = updatedStats[subjectId] || { subjectId, totalAnswered: 0, correctCount: 0 };
      
      updatedStats[subjectId] = {
        subjectId,
        totalAnswered: currentSub.totalAnswered + 1,
        correctCount: currentSub.correctCount + (isCorrect ? 1 : 0)
      };

      const newSolved = prev.totalQuestionsSolved + 1;
      const newAccuracy = calculateAccuracy(updatedStats);

      const updated = {
        ...prev,
        totalQuestionsSolved: newSolved,
        subjectStats: updatedStats,
        overallAccuracy: newAccuracy,
      };

      localStorage.setItem('neet_analytics_v1', JSON.stringify(updated));
      return updated;
    });
  };

  // Save Grand Test score
  const handleSaveScore = (testId: string, score: number, correct: number, incorrect: number, skipped: number) => {
    setAnalytics(prev => {
      // Avoid duplicated score entries for the same test
      const filteredScores = prev.grandTestScores.filter(s => s.testId !== testId);
      const newScores = [...filteredScores, { testId, score, date: new Date().toLocaleDateString() }];
      
      // Update overall solved count
      const testTotalSolved = correct + incorrect;
      const newSolved = prev.totalQuestionsSolved + testTotalSolved;

      // Update subject-wise stats slightly for all 19 subjects proportionally based on correct/incorrect ratios
      // to populate the accuracy graphs meaningfully upon GT submission
      const updatedStats = { ...prev.subjectStats };
      const subjectsRepresented = ['anatomy', 'physiology', 'biochemistry', 'pathology', 'microbiology', 'pharmacology', 'fmt', 'psm', 'medicine', 'dermatology', 'psychiatry', 'surgery', 'orthopedics', 'anesthesia', 'radiodiagnosis', 'obg', 'pediatrics', 'ophthalmology', 'ent'];
      
      // Distribute correct/incorrect count evenly across subjects to seed mock dashboards
      const avgCorrect = Math.round(correct / subjectsRepresented.length) || 1;
      const avgTotal = Math.round(testTotalSolved / subjectsRepresented.length) || 2;

      subjectsRepresented.forEach(subId => {
        const current = updatedStats[subId] || { subjectId: subId, totalAnswered: 0, correctCount: 0 };
        updatedStats[subId] = {
          subjectId: subId,
          totalAnswered: current.totalAnswered + avgTotal,
          correctCount: current.correctCount + avgCorrect
        };
      });

      const newAccuracy = calculateAccuracy(updatedStats);

      const updated = {
        ...prev,
        grandTestsCompleted: newScores.length,
        grandTestScores: newScores,
        totalQuestionsSolved: newSolved,
        subjectStats: updatedStats,
        overallAccuracy: newAccuracy
      };

      localStorage.setItem('neet_analytics_v1', JSON.stringify(updated));
      return updated;
    });
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard analytics={analytics} onNavigate={setCurrentView} />;
      case 'book-topics':
        return <SubjectReview onNavigate={setCurrentView} />;
      case 'qbank':
        return <QuestionBank analytics={analytics} onRecordAnswer={handleRecordAnswer} onNavigate={setCurrentView} />;
      case 'grand-tests':
        return <GrandTests analytics={analytics} onSaveScore={handleSaveScore} onNavigate={setCurrentView} />;
      case 'flashcards':
        return <Flashcards onNavigate={setCurrentView} />;
      case 'analytics':
        return <AnalyticsTracker analytics={analytics} onNavigate={setCurrentView} />;
      default:
        return <Dashboard analytics={analytics} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col lg:flex-row antialiased">
      
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col w-66 bg-slate-900 text-white shrink-0 justify-between border-r-2 border-slate-950">
        <div className="flex flex-col">
          <div className="p-8">
            <div className="mb-4 flex items-center gap-3 bg-slate-800/50 p-2.5 rounded-xl border border-slate-800">
              <img 
                src={doctorFaceIcon} 
                alt="Dr. Rushil Patel Avatar" 
                className="w-10 h-10 rounded-full border-2 border-blue-400 object-cover shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest font-black text-blue-400 truncate">Dr. Rushil Patel</p>
                <p className="text-[8px] uppercase tracking-widest font-black text-slate-500 truncate">Core Candidate</p>
              </div>
            </div>
            <h1 className="text-3xl font-black leading-tight tracking-tighter italic text-blue-400">
              NEETPG<br />PULSE
            </h1>
            <p className="text-[9px] uppercase tracking-widest font-black text-slate-500 mt-1">
              ACTIVE SUITE
            </p>
          </div>
          
          <nav className="px-4 space-y-1.5">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: Flame },
              { id: 'book-topics', name: 'Book Topics', icon: BookOpen },
              { id: 'qbank', name: 'Practice QBank', icon: HelpCircle },
              { id: 'grand-tests', name: 'Grand Tests (20)', icon: GraduationCap },
              { id: 'flashcards', name: 'Revision Flashcards', icon: Brain },
              { id: 'analytics', name: 'Analytics', icon: BarChart3 }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = currentView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentView(tab.id)}
                  className={`w-full p-3 rounded-xl font-bold text-xs uppercase tracking-wider text-left transition-all flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30 font-extrabold'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <TabIcon size={15} className={isActive ? 'text-white' : 'text-slate-500'} />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6 space-y-4">
          {/* Final Countdown Widget */}
          <div className="bg-rose-600 p-4 rounded-2xl text-center shadow-lg border border-rose-500">
            <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-rose-100">Final Countdown</p>
            <p className="text-3xl font-black text-white">07 DAYS</p>
            <p className="text-[10px] font-medium opacity-80 mt-1 text-rose-100">TO THE BIG DAY</p>
          </div>

          {/* Streak Indicator */}
          <div className="flex items-center justify-between bg-slate-800 border border-slate-700 px-4 py-2.5 rounded-xl">
            <div className="flex items-center gap-1.5">
              <Flame size={16} className="text-amber-400 fill-amber-400" />
              <span className="text-[10px] uppercase font-bold text-slate-300">Streak</span>
            </div>
            <span className="text-xs font-black text-amber-400">{analytics.streak} Days</span>
          </div>
        </div>
      </aside>

      {/* Main Container Stage */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-y-auto">
        {/* Mobile top nav bar (hidden on desktop) */}
        <header className="lg:hidden bg-slate-900 text-white sticky top-0 z-40 px-4 py-3 border-b-2 border-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
            <img 
              src={doctorFaceIcon} 
              alt="Dr. Rushil Patel" 
              className="w-8 h-8 rounded-full border-2 border-blue-400 object-cover"
              referrerPolicy="no-referrer"
            />
            <h1 className="text-xl font-black leading-tight tracking-tighter italic text-blue-400">
              NEETPG PULSE
            </h1>
          </div>
          <div className="flex items-center gap-1 bg-rose-600 px-2.5 py-1 rounded-lg text-white">
            <Flame size={14} className="fill-white" />
            <span className="text-[10px] font-black">{analytics.streak}D STREAK</span>
          </div>
        </header>

        {/* Content Box */}
        <main className="flex-1 p-4 md:p-8">
          {renderActiveView()}
        </main>

        {/* Minimalist Footer */}
        <footer className="bg-white border-t-2 border-slate-900 py-6 text-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          NEET PG Pulse Prep Suite &copy; 2026. Mapped directly to Harrison's, Gray's, and Nelson's clinical standards.
        </footer>
      </div>

      {/* Mobile Responsive Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900 text-white border-t-2 border-slate-950 z-40 grid grid-cols-6 h-14 justify-items-center items-center">
        {[
          { id: 'dashboard', name: 'Home', icon: Flame },
          { id: 'book-topics', name: 'Topics', icon: BookOpen },
          { id: 'qbank', name: 'QBank', icon: HelpCircle },
          { id: 'grand-tests', name: 'Mocks', icon: GraduationCap },
          { id: 'flashcards', name: 'Flash', icon: Brain },
          { id: 'analytics', name: 'Charts', icon: BarChart3 }
        ].map((tab) => {
          const TabIcon = tab.icon;
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full text-[9px] font-bold ${
                isActive ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <TabIcon size={18} />
              <span className="mt-0.5">{tab.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Push footer padding for mobile nav bar */}
      <div className="h-14 lg:hidden shrink-0"></div>
    </div>
  );
}
