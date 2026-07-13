import React, { useState, useEffect, useRef } from 'react';
import { Play, ClipboardList, Clock, AlertTriangle, CheckCircle2, XCircle, ArrowLeft, ArrowRight, Bookmark, RotateCcw, Award } from 'lucide-react';
import { generateGrandTestQuestions } from '../data/neetData';
import { MCQ, UserAnswer, GrandTestSession, PerformanceAnalytics } from '../types';

interface GrandTestsProps {
  analytics: PerformanceAnalytics;
  onSaveScore: (testId: string, score: number, correct: number, incorrect: number, skipped: number) => void;
  onNavigate: (view: string) => void;
}

export default function GrandTests({ analytics, onSaveScore, onNavigate }: GrandTestsProps) {
  const [selectedTestId, setSelectedTestId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<{ [key: string]: UserAnswer }>({});
  const [isExamRunning, setIsExamRunning] = useState<boolean>(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(210 * 60); // 210 minutes = 3h 30m
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize questions when test is selected
  useEffect(() => {
    if (selectedTestId) {
      const gts = generateGrandTestQuestions(selectedTestId);
      setQuestions(gts);
      setCurrentIdx(0);
      setAnswers({});
      setIsSubmitted(false);
      setTimeRemaining(210 * 60);
    }
  }, [selectedTestId]);

  // Exam Timer
  useEffect(() => {
    if (isExamRunning && !isSubmitted && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleSubmitExam(true); // Auto-submit on timeout
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isExamRunning, isSubmitted, timeRemaining]);

  // Start exam trigger
  const handleStartExam = (testId: string) => {
    setSelectedTestId(testId);
    setIsExamRunning(true);
  };

  // Submit calculations
  const handleSubmitExam = (isAuto = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsExamRunning(false);
    setIsSubmitted(true);
    setShowSubmitModal(false);

    // Calculate NEET PG marking scheme: +4 for correct, -1 for incorrect, 0 for skipped
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;

    questions.forEach((q) => {
      const ans = answers[q.id];
      if (!ans || ans.selectedOption === -1) {
        skipped++;
      } else if (ans.selectedOption === q.correctAnswer) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const calculatedScore = correct * 4 - incorrect * 1;
    onSaveScore(selectedTestId!, calculatedScore, correct, incorrect, skipped);
  };

  // Option select trigger
  const handleSelectOption = (optionIdx: number) => {
    if (isSubmitted) return;

    setAnswers((prev) => {
      const currentAns = prev[questions[currentIdx].id] || {
        questionId: questions[currentIdx].id,
        selectedOption: -1,
        isMarkedForReview: false,
        timeSpentSeconds: 0,
      };

      return {
        ...prev,
        [questions[currentIdx].id]: {
          ...currentAns,
          selectedOption: optionIdx,
        },
      };
    });
  };

  // Flag/Unflag Review
  const toggleMarkForReview = () => {
    if (isSubmitted) return;

    setAnswers((prev) => {
      const currentAns = prev[questions[currentIdx].id] || {
        questionId: questions[currentIdx].id,
        selectedOption: -1,
        isMarkedForReview: false,
        timeSpentSeconds: 0,
      };

      return {
        ...prev,
        [questions[currentIdx].id]: {
          ...currentAns,
          isMarkedForReview: !currentAns.isMarkedForReview,
        },
      };
    });
  };

  // Formatter for countdown
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Subject sections map for standard NEET PG pattern visual separation
  const getQuestionSection = (idx: number) => {
    if (idx < 34) return { name: 'Section A (Pre-Clinical)', color: 'text-blue-700 bg-blue-50 border-blue-200' };
    if (idx < 92) return { name: 'Section B (Para-Clinical)', color: 'text-teal-700 bg-teal-50 border-teal-200' };
    return { name: 'Section C (Clinical Science)', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  // Color key for navigation palette boxes
  const getPaletteBoxColor = (idx: number) => {
    const qId = questions[idx]?.id;
    const ans = answers[qId];
    const isActive = idx === currentIdx;

    let baseColor = 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'; // Unvisited

    if (ans) {
      if (ans.isMarkedForReview) {
        baseColor = 'bg-purple-600 border-slate-900 text-white hover:bg-purple-700';
      } else if (ans.selectedOption !== -1) {
        baseColor = 'bg-emerald-600 border-slate-900 text-white hover:bg-emerald-700';
      } else if (ans.selectedOption === -1) {
        baseColor = 'bg-amber-500 border-slate-900 text-white hover:bg-amber-600'; // Visited but skipped
      }
    }

    return `${baseColor} ${isActive ? 'ring-2 ring-slate-950 ring-offset-2 scale-110 z-10' : ''}`;
  };

  // Return to list view
  const exitTestSession = () => {
    setSelectedTestId(null);
    setIsExamRunning(false);
    setIsSubmitted(false);
  };

  // Standard Test List
  if (!selectedTestId) {
    return (
      <div className="space-y-6 animate-fade-in" id="gt-selector-view">
        <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest underline decoration-blue-500 decoration-2 underline-offset-4 mb-1">
              National Mock Registry
            </p>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">NEET PG 180-MCQs Grand Tests</h1>
            <p className="text-xs text-slate-500 font-bold">
              Take simulated, standard-weighted grand tests to benchmark your readiness and track diagnostic percentiles.
            </p>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-xs transition-all self-start md:self-auto"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* 20 Grand Test Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="grand-test-cards-grid">
          {Array.from({ length: 20 }).map((_, index) => {
            const testId = `gt-${index + 1}`;
            const recordedScore = analytics.grandTestScores.find((s) => s.testId === testId);
            const isDone = !!recordedScore;

            return (
              <div
                key={testId}
                className={`bg-white p-6 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-4 shadow-xs ${
                  isDone ? 'border-emerald-500 bg-emerald-50/10' : 'border-slate-900'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] text-blue-600 font-black tracking-widest uppercase">
                      National Mock {index + 1}
                    </span>
                    <h3 className="font-black text-slate-900 text-base uppercase">Grand Test {index + 1}</h3>
                  </div>
                  <div className={`p-2.5 rounded-xl border-2 ${isDone ? 'bg-emerald-50 text-emerald-600 border-emerald-500' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                    <ClipboardList size={20} />
                  </div>
                </div>

                <div className="text-xs text-slate-500 space-y-1.5 border-t-2 border-slate-100 pt-3 font-medium">
                  <p className="flex justify-between">
                    <span>Questions:</span> <span className="font-black text-slate-900">180 MCQs</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Duration:</span> <span className="font-black text-slate-900">210 minutes</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Negative Marking:</span> <span className="font-black text-rose-600">-1 mark / item</span>
                  </p>
                </div>

                {isDone ? (
                  <div className="bg-emerald-50 border-2 border-emerald-500 rounded-xl p-3 space-y-1.5">
                    <div className="flex justify-between text-xs font-black text-slate-800 uppercase tracking-tight">
                      <span>Recorded Score:</span>
                      <span className="text-emerald-700 font-black">{recordedScore.score} / 720</span>
                    </div>
                    <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden border border-emerald-300">
                      <div
                        className="bg-emerald-600 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(0, (recordedScore.score / 720) * 100))}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-400 italic uppercase font-bold tracking-wider">No score recorded yet. Prepare and attempt!</div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => handleStartExam(testId)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border-2 border-slate-900 shadow-xs ${
                      isDone
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <Play size={13} fill="currentColor" />
                    {isDone ? 'Re-attempt Mock' : 'Begin Mock Exam'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active testing or Review Screen
  return (
    <div className="space-y-6 animate-fade-in" id="mock-exam-console">
      {/* Top Console Bar */}
      <div className="bg-slate-900 text-white p-4 md:p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm border-2 border-slate-950">
        <div className="flex items-center gap-4">
          <button
            onClick={exitTestSession}
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-slate-300 border border-slate-700"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="space-y-1">
            <h1 className="text-lg font-black tracking-tight flex items-center gap-2 uppercase">
              National Mock: {selectedTestId?.toUpperCase()}
              {isSubmitted && <span className="bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded font-black uppercase">Submitted</span>}
            </h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">NEET PG NBEMS Core Simulator</p>
          </div>
        </div>

        {/* Dynamic Timer or Performance ribbon */}
        {!isSubmitted ? (
          <div className="flex items-center gap-4 bg-slate-850 px-4 py-2.5 rounded-xl border border-slate-800">
            <Clock size={18} className="text-blue-400 animate-pulse" />
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Remaining Time</p>
              <p className="font-mono text-sm font-black text-white tracking-widest">{formatTime(timeRemaining)}</p>
            </div>
          </div>
        ) : (
          <button
            onClick={exitTestSession}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md border-2 border-slate-950"
          >
            Exit and Review Scores
          </button>
        )}
      </div>

      {/* Main Panel layout */}
      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Left Interactive Question Box */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-xs p-6 space-y-6 relative overflow-hidden">
            {/* Subject Tag Section break */}
            <div className="flex justify-between items-center border-b-2 border-slate-100 pb-4">
              <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded border-2 border-slate-900 ${getQuestionSection(currentIdx).color}`}>
                {getQuestionSection(currentIdx).name}
              </span>
              <span className="text-xs text-slate-500 font-black uppercase tracking-wide">
                Item {currentIdx + 1} of 180
              </span>
            </div>

            {/* Question description */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-950 leading-relaxed">
                {questions[currentIdx]?.questionText}
              </h3>
            </div>

            {/* MCQ Options */}
            <div className="grid gap-3" id="mcq-options-group">
              {questions[currentIdx]?.options.map((opt, optIdx) => {
                const isSelected = answers[questions[currentIdx].id]?.selectedOption === optIdx;
                const isCorrect = questions[currentIdx].correctAnswer === optIdx;
                
                let optionStyle = 'border-slate-200 hover:bg-slate-50 hover:border-slate-900 text-slate-800 font-bold';
                
                if (isSubmitted) {
                  if (isCorrect) {
                    optionStyle = 'bg-emerald-100 border-slate-900 text-emerald-950 font-black';
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'bg-rose-100 border-slate-900 text-rose-950 font-black';
                  } else {
                    optionStyle = 'opacity-50 border-slate-200 text-slate-400';
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-blue-50 border-slate-900 text-blue-950 font-black';
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-4 rounded-xl border-2 text-xs transition-all flex items-center justify-between ${optionStyle}`}
                  >
                    <span className="pr-4">{opt}</span>
                    {isSubmitted && isCorrect && <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />}
                    {isSubmitted && isSelected && !isCorrect && <XCircle size={16} className="text-rose-700 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Flag or review area */}
            {!isSubmitted && (
              <div className="flex items-center justify-between pt-4 border-t-2 border-slate-100 text-xs">
                <button
                  onClick={toggleMarkForReview}
                  className={`flex items-center gap-1.5 font-black uppercase tracking-wider transition-all ${
                    answers[questions[currentIdx]?.id]?.isMarkedForReview
                      ? 'text-purple-600'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Bookmark size={14} fill={answers[questions[currentIdx]?.id]?.isMarkedForReview ? 'currentColor' : 'none'} />
                  {answers[questions[currentIdx]?.id]?.isMarkedForReview ? 'Marked for Review' : 'Mark for Review'}
                </button>
                {answers[questions[currentIdx]?.id]?.selectedOption !== undefined && answers[questions[currentIdx]?.id]?.selectedOption !== -1 && (
                  <button
                    onClick={() => handleSelectOption(-1)}
                    className="text-slate-500 hover:text-rose-600 font-black uppercase tracking-wider transition-all"
                  >
                    Clear Selected Option
                  </button>
                )}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-between items-center pt-2 border-t-2 border-slate-100">
              <button
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 px-4 py-2.5 rounded-xl border-2 border-slate-900 transition-all flex items-center gap-1"
              >
                ← Previous
              </button>
              
              {!isSubmitted && (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 shadow-xs transition-all"
                >
                  Submit Exam
                </button>
              )}

              <button
                onClick={() => setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1))}
                disabled={currentIdx === questions.length - 1}
                className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 px-4 py-2.5 rounded-xl border-2 border-slate-900 transition-all flex items-center gap-1"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Post Submission Review rationale explanations */}
          {isSubmitted && (
            <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-xs p-6 space-y-4 animate-slide-up" id="rationales-panel">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5 underline decoration-blue-500 decoration-2 underline-offset-4">
                <Award size={14} className="text-blue-600" />
                Standard Textbook Rationale & Insights
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                {questions[currentIdx]?.explanation}
              </p>
              <div className="text-[10px] text-slate-500 border-t-2 border-slate-100 pt-3 font-bold uppercase tracking-wider">
                Reference standard guide: {questions[currentIdx]?.referenceBook}
              </div>
            </div>
          )}
        </div>

        {/* Right Palette Nav Grid */}
        <div className="lg:col-span-1 bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            <h3 className="font-black text-slate-900 text-xs tracking-widest uppercase border-b-2 border-slate-100 pb-2.5">
              Question Palette
            </h3>
            
            {/* Color keys */}
            <div className="grid grid-cols-2 gap-2 text-[9px] text-slate-500 font-black uppercase tracking-tight">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-emerald-600 rounded"></span> Answered
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-amber-500 rounded"></span> Skipped
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-purple-600 rounded"></span> In Review
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-100 border-2 border-slate-200 rounded"></span> Unvisited
              </div>
            </div>

            {/* Scrollable Palette Box Grid */}
            <div className="grid grid-cols-5 gap-1.5 pt-2 h-[45vh] overflow-y-auto custom-scrollbar" id="palette-grid-boxes">
              {questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`aspect-square rounded-lg border-2 text-xs font-black transition-all flex items-center justify-center ${getPaletteBoxColor(idx)}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-slate-100 pt-4 space-y-3">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest text-center">
              Simulation Console
            </p>
            {!isSubmitted && (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-xs font-black uppercase border-2 border-slate-900 tracking-wider shadow-xs transition-all flex items-center justify-center gap-1"
              >
                Complete & Grade
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-slate-900 text-center space-y-6 animate-scale-up">
            <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto border-2 border-rose-200">
              <AlertTriangle size={32} />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900 tracking-tight uppercase">Lodge Mock Answers?</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Are you sure you want to finalize this exam session? You have answered{' '}
                <span className="font-black text-blue-600">
                  {Object.values(answers).filter((a: any) => a.selectedOption !== -1).length}
                </span>{' '}
                out of 180 questions. Review, scoring, and performance analytics will compile instantly.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 transition-all"
              >
                Keep Testing
              </button>
              <button
                onClick={() => handleSubmitExam(false)}
                className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-700 transition-all border-2 border-slate-900 shadow-sm"
              >
                Yes, Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
