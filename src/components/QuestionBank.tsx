import React, { useState, useEffect } from 'react';
import { HelpCircle, Filter, BookOpen, CheckCircle, XCircle, ChevronRight, RefreshCw, Award } from 'lucide-react';
import { SUBJECTS, generateQuestionsForSubject } from '../data/neetData';
import { MCQ, QuestionType, PerformanceAnalytics } from '../types';

interface QuestionBankProps {
  analytics: PerformanceAnalytics;
  onRecordAnswer: (subjectId: string, isCorrect: boolean) => void;
  onNavigate: (view: string) => void;
}

export default function QuestionBank({ analytics, onRecordAnswer, onNavigate }: QuestionBankProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('anatomy');
  const [filterType, setFilterType] = useState<QuestionType | 'all'>('all');
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [sessionScore, setSessionScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });

  // Generate dynamic practice bank whenever subject changes
  useEffect(() => {
    // Generate 35 high-yield questions for self-paced practice
    const subjectQues = generateQuestionsForSubject(selectedSubjectId, 35, 101);
    
    // Filter by type if applicable
    const filtered = filterType === 'all' 
      ? subjectQues 
      : subjectQues.filter(q => q.questionType === filterType);

    setQuestions(filtered);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
  }, [selectedSubjectId, filterType]);

  const activeQuestion = questions[currentIdx];

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === activeQuestion.correctAnswer;
    if (isCorrect) {
      setSessionScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    }
    setSessionScore(prev => ({ ...prev, total: prev.total + 1 }));

    // Send to parent to update local stats and streak
    onRecordAnswer(selectedSubjectId, isCorrect);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Re-seed to generate a fresh dynamic batch
      const extraSeed = Math.floor(Math.random() * 1000) + 1;
      const subjectQues = generateQuestionsForSubject(selectedSubjectId, 35, extraSeed);
      const filtered = filterType === 'all' 
        ? subjectQues 
        : subjectQues.filter(q => q.questionType === filterType);
      
      setQuestions(filtered);
      setCurrentIdx(0);
    }
  };

  const currentSubjectMeta = SUBJECTS.find(s => s.id === selectedSubjectId) || SUBJECTS[0];

  return (
    <div className="grid lg:grid-cols-4 gap-8 animate-fade-in" id="neet-qbank">
      {/* Left Filter Bar */}
      <div className="lg:col-span-1 bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-6">
        <div className="space-y-4">
          <h3 className="font-black text-slate-900 text-xs tracking-widest flex items-center gap-2 border-b-2 border-slate-100 pb-2.5 uppercase">
            <Filter size={14} className="text-blue-600" /> Filters & Style
          </h3>
          
          {/* Question Type Filter */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Question Style</label>
            <div className="grid grid-cols-1 gap-1.5">
              {(['all', 'clinical', 'direct'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-black text-left transition-all capitalize border-2 ${
                    filterType === type
                      ? 'bg-blue-600 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  {type === 'all' ? 'All Practice Items' : type === 'clinical' ? 'Clinical Cases' : 'Concept Checks'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 19 Subject selector */}
        <div className="space-y-3 pt-2">
          <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider px-1">Choose Subject</label>
          <div className="space-y-1 max-h-[45vh] overflow-y-auto custom-scrollbar pr-1" id="qbank-subject-list">
            {SUBJECTS.map((sub) => {
              const isSelected = sub.id === selectedSubjectId;
              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-between border-2 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-950'
                      : 'text-slate-700 hover:bg-slate-100 border-transparent'
                  }`}
                >
                  <span className="truncate uppercase text-[10px] tracking-wide">{sub.name}</span>
                  <span className={`text-[9px] px-2 py-0.5 rounded font-black ${isSelected ? 'bg-slate-800 text-blue-400' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                    {sub.weightageQuestions}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Question Work Area */}
      <div className="lg:col-span-3 space-y-6 animate-slide-up">
        {/* Practice Stats Header */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase italic">QBank: {currentSubjectMeta.name}</h1>
            <p className="text-xs text-slate-500 font-bold">
              Standard Reference: <span className="text-blue-600 underline decoration-blue-500 decoration-1 underline-offset-2">{currentSubjectMeta.standardBook}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-slate-900 text-white px-4 py-2.5 rounded-xl border-2 border-slate-950 text-xs font-black uppercase tracking-wider shadow-sm">
            <span className="text-slate-400">Session Acc:</span>
            <span className="text-emerald-400">
              {sessionScore.total > 0 ? `${Math.round((sessionScore.correct / sessionScore.total) * 100)}%` : '100%'}
            </span>
            <span className="text-slate-600">|</span>
            <span>Solved: <strong className="text-blue-400 font-black">{sessionScore.total}</strong></span>
          </div>
        </div>

        {/* Practice Question Card */}
        {activeQuestion ? (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-6">
              
              {/* Question tags */}
              <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3">
                <span className={`text-[9px] font-black px-2.5 py-1 rounded border uppercase tracking-widest ${
                  activeQuestion.questionType === 'clinical' 
                    ? 'text-teal-700 bg-teal-50 border-teal-200' 
                    : 'text-indigo-700 bg-indigo-50 border-indigo-200'
                }`}>
                  {activeQuestion.questionType === 'clinical' ? 'Clinical Vignette' : 'Concept Recall'}
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Difficulty: {activeQuestion.difficulty}
                </span>
              </div>

              {/* Question text */}
              <h3 className="text-sm font-extrabold text-slate-900 leading-relaxed">
                {activeQuestion.questionText}
              </h3>

              {/* Options Group */}
              <div className="grid gap-3" id="qbank-options">
                {activeQuestion.options.map((opt, idx) => {
                  const isOptSelected = selectedOption === idx;
                  const isCorrectOpt = activeQuestion.correctAnswer === idx;

                  let optStyle = 'border-slate-200 hover:bg-slate-50 hover:border-slate-900 text-slate-800 font-bold';

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      optStyle = 'bg-emerald-100 border-slate-900 text-emerald-950 font-black';
                    } else if (isOptSelected && !isCorrectOpt) {
                      optStyle = 'bg-rose-100 border-slate-900 text-rose-950 font-black';
                    } else {
                      optStyle = 'opacity-50 border-slate-200 text-slate-400';
                    }
                  } else if (isOptSelected) {
                    optStyle = 'bg-blue-50 border-slate-900 text-blue-950 font-black';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 rounded-xl border-2 text-xs transition-all flex items-center justify-between ${optStyle}`}
                    >
                      <span className="pr-4">{opt}</span>
                      {isAnswered && isCorrectOpt && <CheckCircle size={15} className="text-emerald-700 shrink-0" />}
                      {isAnswered && isOptSelected && !isCorrectOpt && <XCircle size={15} className="text-rose-700 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Forward controller */}
              {isAnswered && (
                <div className="flex justify-end pt-3 border-t-2 border-slate-100">
                  <button
                    onClick={handleNext}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-950 transition-all shadow-xs flex items-center gap-1 group"
                  >
                    Next Concept <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>

            {/* Answer explanation panel */}
            {isAnswered && (
              <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4 animate-slide-up" id="qbank-rationale">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5 underline decoration-blue-500 decoration-2 underline-offset-4">
                  <Award size={14} className="text-blue-600" />
                  Textbook Rationale & Insight
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                  {activeQuestion.explanation}
                </p>
                <div className="text-[10px] text-slate-500 border-t-2 border-slate-100 pt-3 font-bold uppercase tracking-wider flex items-center gap-1">
                  <BookOpen size={11} className="text-blue-600" /> Standard Textbook Source: {activeQuestion.referenceBook}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border-2 border-slate-900 p-8 text-center space-y-4 shadow-xs">
            <RefreshCw size={48} className="mx-auto text-slate-400 animate-spin" />
            <div className="space-y-1">
              <h3 className="font-black uppercase text-slate-900">Loading Practice Items...</h3>
              <p className="text-xs text-slate-500">Compiling standard clinical vignettes.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
