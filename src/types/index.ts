export interface GameState {
  currentQuestionIndex: number;
  correctAnswers: number;
  totalQuestions: number;
  completed: boolean;
  answeredQuestions: number[];
  revealedPieces: number;
  totalPieces: number;
  // New fields for game rules
  wrongAttempts: Record<number, number>; // questionId -> wrong count
  dailyQuestionsAnswered: number; // Questions answered today
  currentDay: number; // Current day (1-7)
  lastPlayDate: string | null; // Last date played (YYYY-MM-DD)
  gamePhase: 'main' | 'video' | 'final'; // Current game phase
  videoWatched: boolean;
  finalQuestionsStarted: boolean;
  gameFailed: boolean;
}

export const STORAGE_KEY = 'solve-me-game-state';

export const GRID_ROWS = 5;
export const GRID_COLS = 9;
export const TOTAL_PIECES = GRID_ROWS * GRID_COLS; // 45 pieces
export const QUESTIONS_PER_DAY = 5;
export const TOTAL_DAYS = 7;
export const TOTAL_MAIN_QUESTIONS = 35;
export const FINAL_QUESTIONS_COUNT = 5;

