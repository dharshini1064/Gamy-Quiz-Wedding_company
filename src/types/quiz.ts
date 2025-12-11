export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct answer
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: (number | null)[];
  showResults: boolean;
}

export type QuizAction =
  | { type: 'SELECT_ANSWER'; questionIndex: number; answerIndex: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'PREV_QUESTION' }
  | { type: 'SUBMIT_QUIZ' }
  | { type: 'RESTART_QUIZ' };

