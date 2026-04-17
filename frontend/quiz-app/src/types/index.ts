export interface Question {
  id: number;
  question: string;
  choices: string[];
  correct_answer: string;
  level: number;
}

export interface QuizState {
  currentLevel: number;
  score: number;
  timeLeft: number; // en secondes (300s = 5min)
  questions: Question[];
  isGameOver: boolean;
}
