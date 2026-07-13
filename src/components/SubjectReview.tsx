import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle2, ChevronRight, HelpCircle, Layers, ArrowRight } from 'lucide-react';
import { SUBJECTS, TOPIC_EXPLANATIONS } from '../data/neetData';

interface SubjectReviewProps {
  onNavigate: (view: string) => void;
}

export default function SubjectReview({ onNavigate }: SubjectReviewProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('anatomy');
  const [activeTab, setActiveTab] = useState<'textbook' | 'interactive'>('textbook');

  const selectedSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const explanations = TOPIC_EXPLANATIONS.filter((e) => e.subjectId === selectedSubjectId);

  return (
    <div className="grid lg:grid-cols-4 gap-8 animate-fade-in" id="neet-subject-review">
      {/* Sidebar Selector */}
      <div className="lg:col-span-1 bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4 max-h-[85vh] overflow-y-auto custom-scrollbar animate-slide-up">
        <h3 className="font-black text-slate-400 text-[10px] tracking-widest px-2 uppercase underline decoration-blue-500 decoration-2 underline-offset-4 mb-2">
          19 Subjects & Books
        </h3>
        <div className="space-y-1.5" id="subject-selector-list">
          {SUBJECTS.map((sub) => {
            const isSelected = sub.id === selectedSubjectId;
            return (
              <button
                key={sub.id}
                onClick={() => {
                  setSelectedSubjectId(sub.id);
                  setActiveTab('textbook');
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-2 ${
                  isSelected
                    ? 'bg-blue-600 text-white border-slate-900 font-black shadow-md'
                    : 'text-slate-700 hover:bg-slate-100 border-transparent'
                }`}
              >
                <div className="truncate pr-2">
                  <p className="font-extrabold truncate uppercase text-[10px] tracking-wider">{sub.name}</p>
                  <p className={`text-[9px] truncate font-medium mt-0.5 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                    {sub.standardBook}
                  </p>
                </div>
                <span
                  className={`text-[9px] font-black uppercase px-2 py-0.5 rounded shrink-0 border ${
                    isSelected ? 'bg-blue-500 border-blue-400 text-white' : 'bg-slate-100 border-slate-200 text-slate-500'
                  }`}
                >
                  {sub.weightageQuestions} Qs
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-3 space-y-6">
        {/* Header Ribbon */}
        <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="bg-blue-50 border border-blue-200 text-blue-700 text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
              {selectedSubject.category}
            </span>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">{selectedSubject.name}</h1>
            <p className="text-xs text-slate-500 font-bold">
              Standard Reference: <span className="text-blue-600 font-black underline decoration-blue-500 decoration-1 underline-offset-2">{selectedSubject.standardBook}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('textbook')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2 ${
                activeTab === 'textbook'
                  ? 'bg-slate-900 text-white border-slate-950 shadow-xs'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              Textbook Summaries
            </button>
            <button
              onClick={() => setActiveTab('interactive')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2 ${
                activeTab === 'interactive'
                  ? 'bg-slate-900 text-white border-slate-950 shadow-xs'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              Interactive Figures
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        {activeTab === 'textbook' ? (
          <div className="space-y-6" id="textbook-summaries-tab">
            {explanations.length > 0 ? (
              explanations.map((topic) => (
                <div key={topic.id} className="bg-white rounded-2xl border-2 border-slate-900 shadow-xs p-6 space-y-6 animate-slide-up">
                  {/* Title and reference */}
                  <div className="border-b-2 border-slate-100 pb-4 space-y-1">
                    <h2 className="text-lg font-black text-slate-900 tracking-tight uppercase">{topic.title}</h2>
                    <p className="text-[10px] text-blue-600 font-bold flex items-center gap-1 uppercase tracking-wider">
                      <BookOpen size={12} /> Standard Citation: {topic.standardBookRef}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{topic.description}</p>

                  {/* High Yield Clinical Pearls */}
                  <div className="bg-slate-50 border-l-4 border-slate-900 border-y border-r border-slate-200 rounded-r-xl p-4 space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5 underline decoration-blue-500 decoration-2 underline-offset-4">
                      <Award size={14} className="text-blue-600" /> High-Yield Clinical Pearls
                    </h4>
                    <ul className="space-y-1.5 pt-1">
                      {topic.clinicalPearls.map((pearl, i) => (
                        <li key={i} className="text-xs text-slate-700 flex items-start gap-2 font-medium">
                          <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>{pearl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Topic Table summary if exists */}
                  {topic.tableData && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest underline decoration-blue-500 decoration-2 underline-offset-4">
                        Comparative Diagnostic Matrix
                      </h4>
                      <div className="overflow-x-auto border-2 border-slate-900 rounded-xl shadow-xs mt-2">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-900 border-b-2 border-slate-900 text-white font-black uppercase tracking-wider">
                              {topic.tableData.headers.map((header, idx) => (
                                <th key={idx} className="p-3">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {topic.tableData.rows.map((row, rowIdx) => (
                              <tr
                                key={rowIdx}
                                className={`border-b border-slate-200 hover:bg-slate-50 transition-colors font-medium ${
                                  rowIdx % 2 === 1 ? 'bg-slate-50/50' : ''
                                }`}
                              >
                                {row.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={`p-3 text-slate-700 ${cellIdx === 0 ? 'font-black text-slate-900 bg-slate-50/50' : ''}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border-2 border-slate-900 p-8 text-center space-y-4 shadow-xs">
                <HelpCircle size={48} className="mx-auto text-slate-400" />
                <div className="space-y-1">
                  <h3 className="font-black uppercase text-slate-900">Custom High-Yield Outline</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    We cover detailed textbook diagnostic matrices for core subjects. For this clinical rotation, you can directly launch the practice bank or active-recall flashcards.
                  </p>
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onNavigate('qbank')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 shadow-xs"
                  >
                    Launch QBank
                  </button>
                  <button
                    onClick={() => onNavigate('flashcards')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-200 shadow-xs"
                  >
                    Open Flashcards
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6" id="interactive-visualizer-tab">
            {explanations.length > 0 ? (
              explanations.map((topic) => (
                <div key={topic.id} className="bg-white rounded-2xl border-2 border-slate-900 shadow-xs p-6 space-y-8 animate-slide-up">
                  <div className="border-b-2 border-slate-100 pb-4">
                    <h2 className="text-lg font-black text-slate-900 tracking-tight uppercase">
                      Visual Reference: {topic.title}
                    </h2>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      Standard illustration blueprints from {topic.standardBookRef}
                    </p>
                  </div>

                  {/* Figure/Flow Layout */}
                  {topic.figureDesign && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-1.5 underline decoration-blue-500 decoration-2 underline-offset-4">
                        <Layers size={14} className="text-blue-600" />
                        Interactive Diagram Flow ({topic.figureDesign.type} view)
                      </h4>
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 relative pt-2">
                        {topic.figureDesign.elements.map((elem, idx) => (
                          <div
                            key={idx}
                            className={`p-4 rounded-xl border-2 border-slate-900 flex flex-col justify-between space-y-3 relative group hover:shadow-md transition-all ${
                              elem.color || 'bg-slate-50 text-slate-800'
                            }`}
                          >
                            <div className="space-y-1.5">
                              <span className="bg-slate-900 border border-slate-950 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-xs">
                                {idx + 1}
                              </span>
                              <h5 className="font-extrabold text-xs uppercase tracking-tight text-slate-900">{elem.label}</h5>
                              <p className="text-[10px] opacity-90 leading-relaxed font-medium">{elem.description}</p>
                            </div>
                            {idx < (topic.figureDesign?.elements.length || 0) - 1 && (
                              <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 p-1 bg-white border-2 border-slate-900 rounded-full shadow-xs">
                                <ArrowRight size={10} className="text-slate-900" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Animated Visual Chart */}
                  {topic.chartData && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest underline decoration-blue-500 decoration-2 underline-offset-4">
                        Epidemiological & Functional Distribution
                      </h4>
                      
                      <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-900 shadow-xs space-y-4 mt-2">
                        {topic.chartData.map((data, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-xs font-black uppercase text-slate-800 tracking-wider">
                              <span>{data.label}</span>
                              <span>{data.value}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-3.5 rounded-full overflow-hidden relative border border-slate-300">
                              <div
                                className="h-full rounded-full transition-all duration-1000 ease-out"
                                style={{
                                  width: `${data.value}%`,
                                  backgroundColor: data.color || '#2563eb',
                                }}
                              />
                            </div>
                          </div>
                        ))}
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide text-center pt-2">
                          *Percentages show high-yield comparative significance / root contributions based on standard criteria.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border-2 border-slate-900 p-8 text-center space-y-4 shadow-xs">
                <HelpCircle size={48} className="mx-auto text-slate-400" />
                <div className="space-y-1">
                  <h3 className="font-black uppercase text-slate-900">Custom High-Yield Outline</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    We cover detailed textbook diagnostic matrices for core subjects. For this clinical rotation, you can directly launch the practice bank or active-recall flashcards.
                  </p>
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onNavigate('qbank')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 shadow-xs"
                  >
                    Launch QBank
                  </button>
                  <button
                    onClick={() => onNavigate('flashcards')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-200 shadow-xs"
                  >
                    Open Flashcards
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
