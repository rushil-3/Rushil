import React, { useState, useEffect } from 'react';
import { Brain, Bookmark, CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, RotateCcw, Award } from 'lucide-react';
import { SUBJECTS, FLASHCARDS } from '../data/neetData';
import { Flashcard } from '../types';

interface FlashcardsProps {
  onNavigate: (view: string) => void;
}

export default function Flashcards({ onNavigate }: FlashcardsProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<'7-days-revision' | 'all'>('7-days-revision');
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]); // Card IDs

  // Build filtered cards on filter changes
  useEffect(() => {
    let filtered = FLASHCARDS;

    if (selectedSubjectId !== 'all') {
      filtered = filtered.filter(c => c.subjectId === selectedSubjectId);
    }

    if (selectedTag !== 'all') {
      filtered = filtered.filter(c => c.tag === selectedTag);
    }

    setCards(filtered);
    setCurrentIdx(0);
    setIsFlipped(false);
  }, [selectedSubjectId, selectedTag]);

  const activeCard = cards[currentIdx];

  const handleFlip = () => {
    setIsFlipped(prev => !prev);
  };

  const toggleMastered = (cardId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Stop flipping the card on button click
    setMasteredCards(prev => {
      if (prev.includes(cardId)) {
        return prev.filter(id => id !== cardId);
      } else {
        return [...prev, cardId];
      }
    });
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIdx < cards.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const progressPercentage = cards.length > 0 ? Math.round((masteredCards.filter(id => cards.some(c => c.id === id)).length / cards.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in" id="neet-flashcards">
      {/* Flashcard Header Bar */}
      <div className="bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-pink-100 border border-pink-300 text-pink-800 text-[10px] font-black px-2.5 py-1 rounded uppercase flex items-center gap-1">
              <Brain size={12} /> Revision Flashcards
            </span>
            <span className="bg-rose-100 border border-rose-300 text-rose-800 text-[10px] font-black px-2.5 py-1 rounded uppercase">
              ⏳ 7 Days Before Exam Section
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">Active Recall Memory Desk</h1>
          <p className="text-xs text-slate-500 font-bold">
            Engage active recall to memorize highly volatile medical facts, syndromes, and references in the final week.
          </p>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-xs transition-all self-start md:self-auto"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Filter and progress bar row */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left subject selector dropdowns */}
        <div className="md:col-span-2 bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-wrap gap-4 items-center">
          <div className="space-y-1 shrink-0 w-full sm:w-auto">
            <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Subject Area</label>
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="block w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-2 text-xs font-black text-slate-800 shadow-xs focus:border-blue-500 focus:outline-hidden"
            >
              <option value="all">All 19 Subjects</option>
              {SUBJECTS.map(s => (
                <option key={s.id} value={s.id}>{s.name.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1 shrink-0">
            <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Recall Filter</label>
            <div className="flex gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setSelectedTag('7-days-revision')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide transition-all ${
                  selectedTag === '7-days-revision' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                7-Days Revise Only
              </button>
              <button
                onClick={() => setSelectedTag('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide transition-all ${
                  selectedTag === 'all' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Show All Cards
              </button>
            </div>
          </div>
        </div>

        {/* Mastered Progress Bar */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs font-black text-slate-900 uppercase tracking-wider">
            <span>Recall Mastery</span>
            <span>{masteredCards.filter(id => cards.some(c => c.id === id)).length} / {cards.length} Cards</span>
          </div>
          <div className="space-y-2 pt-2">
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border-2 border-slate-900">
              <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <p className="text-[10px] text-slate-400 italic font-black text-right">{progressPercentage}% Consolidated</p>
          </div>
        </div>
      </div>

      {/* Main Flashcard Card Stage */}
      <div className="max-w-2xl mx-auto space-y-6">
        {activeCard ? (
          <div className="space-y-6">
            {/* Double Sided Flippable Card Frame */}
            <div
              onClick={handleFlip}
              className="h-80 w-full cursor-pointer [perspective:1000px] group"
              id="flippable-card-container"
            >
              <div
                className={`relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* Front Side */}
                <div className={`absolute inset-0 h-full w-full p-8 flex flex-col justify-between [backface-visibility:hidden] z-10 bg-white rounded-2xl border-2 border-slate-900 shadow-xs`}>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-blue-800 bg-blue-100 border border-blue-300 px-2.5 py-1 rounded uppercase tracking-wide">
                      {SUBJECTS.find(s => s.id === activeCard.subjectId)?.name}
                    </span>
                    <button
                      onClick={(e) => toggleMastered(activeCard.id, e)}
                      className={`p-2 rounded-lg transition-all border-2 ${
                        masteredCards.includes(activeCard.id)
                          ? 'bg-emerald-500 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-400 hover:text-emerald-500 border-slate-200'
                      }`}
                      title={masteredCards.includes(activeCard.id) ? 'Marked as Mastered' : 'Mark as Mastered'}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                  </div>

                  <div className="text-center space-y-4">
                    <p className="text-lg md:text-xl font-black text-slate-900 leading-relaxed uppercase">
                      {activeCard.front}
                    </p>
                    <p className="text-[10px] text-blue-600 uppercase tracking-widest font-black select-none animate-pulse">
                      Tap / Click to flip & reveal answer
                    </p>
                  </div>

                  <div className="text-center text-[10px] text-slate-500 font-bold border-t-2 border-slate-100 pt-3 uppercase tracking-wider">
                    Reference Textbook: <span className="text-blue-600 underline underline-offset-2">{activeCard.bookRef}</span>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full p-8 flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)] bg-slate-900 text-white rounded-2xl border-2 border-slate-950 shadow-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-blue-300 bg-white/10 px-2.5 py-1 rounded uppercase tracking-wide">
                      Concept Revealed
                    </span>
                    <button
                      onClick={(e) => toggleMastered(activeCard.id, e)}
                      className={`p-2 rounded-lg transition-all border-2 ${
                        masteredCards.includes(activeCard.id)
                          ? 'bg-emerald-500 text-white border-slate-950 shadow-xs'
                          : 'bg-white/10 text-slate-300 hover:text-emerald-500 border-white/20'
                      }`}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                  </div>

                  <div className="text-center space-y-3">
                    <p className="text-sm md:text-base font-extrabold leading-relaxed text-slate-100">
                      {activeCard.back}
                    </p>
                    <p className="text-[10px] text-blue-400 uppercase tracking-widest font-black select-none">
                      Tap card to flip back
                    </p>
                  </div>

                  <div className="text-center text-[10px] text-slate-400 border-t border-white/10 pt-3 uppercase tracking-wider font-semibold">
                    Standard Citation: <span className="text-blue-300 underline underline-offset-2">{activeCard.bookRef}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stepper Controllers */}
            <div className="flex items-center justify-between px-2">
              <button
                onClick={handlePrev}
                disabled={currentIdx === 0}
                className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 px-4 py-2.5 rounded-xl border-2 border-slate-900 transition-all flex items-center gap-1 shadow-xs"
              >
                <ChevronLeft size={14} /> Back
              </button>

              <div className="text-xs text-slate-900 font-black uppercase tracking-wider bg-white px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-xs">
                Card {currentIdx + 1} of {cards.length}
              </div>

              <button
                onClick={handleNext}
                disabled={currentIdx === cards.length - 1}
                className="text-xs font-black uppercase tracking-wider text-slate-700 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 px-4 py-2.5 rounded-xl border-2 border-slate-900 transition-all flex items-center gap-1 shadow-xs"
              >
                Skip <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border-2 border-slate-900 p-8 text-center space-y-4 shadow-xs">
            <HelpCircle size={48} className="mx-auto text-slate-400 animate-bounce" />
            <div className="space-y-1">
              <h3 className="font-black uppercase text-slate-900">No Revision Cards</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                No active cards matching the current subject filter. Try selecting "All 19 Subjects" or changing your tag selector to view standard cards.
              </p>
            </div>
            <button
              onClick={() => { setSelectedSubjectId('all'); setSelectedTag('7-days-revision'); }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-950 shadow-xs transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
