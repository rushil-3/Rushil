export type SubjectCategory = 'Pre-Clinical' | 'Para-Clinical' | 'Clinical';

export interface SubjectMetadata {
  id: string;
  name: string;
  category: SubjectCategory;
  weightageQuestions: number; // NBEMS standard question count
  standardBook: string;
}

export type QuestionType = 'clinical' | 'direct';

export interface MCQ {
  id: string;
  subjectId: string;
  questionType: QuestionType;
  questionText: string;
  options: string[];
  correctAnswer: number; // 0 to 3 index
  explanation: string;
  referenceBook: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Flashcard {
  id: string;
  subjectId: string;
  front: string;
  back: string;
  tag: '7-days-revision' | 'high-yield' | 'volatile';
  bookRef: string;
}

export interface TopicExplanation {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  standardBookRef: string;
  clinicalPearls: string[];
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  chartData?: {
    label: string;
    value: number;
    color?: string;
  }[];
  figureDesign?: {
    type: 'flow' | 'diagram' | 'comparison';
    elements: {
      label: string;
      description: string;
      color?: string;
    }[];
  };
}

export interface UserAnswer {
  questionId: string;
  selectedOption: number; // -1 for skipped
  isMarkedForReview: boolean;
  timeSpentSeconds: number;
}

export interface GrandTestSession {
  id: string; // "gt-1", "gt-2", etc.
  name: string;
  totalQuestions: number;
  timeRemainingSeconds: number;
  answers: { [key: string]: UserAnswer };
  isSubmitted: boolean;
  score?: number; // Calculated as Correct * 4 - Incorrect * 1 (NEET PG negative marking)
  correctCount?: number;
  incorrectCount?: number;
  skippedCount?: number;
  timeTakenSeconds?: number;
}

export interface SubjectStats {
  subjectId: string;
  totalAnswered: number;
  correctCount: number;
}

export interface PerformanceAnalytics {
  overallAccuracy: number;
  grandTestsCompleted: number;
  totalQuestionsSolved: number;
  subjectStats: { [subjectId: string]: SubjectStats };
  streak: number;
  lastActiveDate?: string;
  grandTestScores: { testId: string; score: number; date: string }[];
}
