import { QuizState, QuizAction } from '../types/quiz';
import { quizQuestions } from '../data/quizData';

const initialState: QuizState = {
  currentQuestionIndex: 0,
  answers: new Array(quizQuestions.length).fill(null),
  showResults: false,
};

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'SELECT_ANSWER':
      const newAnswers = [...state.answers];
      newAnswers[action.questionIndex] = action.answerIndex;
      return {
        ...state,
        answers: newAnswers,
      };

    case 'NEXT_QUESTION':
      if (state.currentQuestionIndex < quizQuestions.length - 1) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1,
        };
      }
      return state;

    case 'PREV_QUESTION':
      if (state.currentQuestionIndex > 0) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex - 1,
        };
      }
      return state;

    case 'SUBMIT_QUIZ':
      return {
        ...state,
        showResults: true,
      };

    case 'RESTART_QUIZ':
      return initialState;

    default:
      return state;
  }
}

export function calculateScore(answers: (number | null)[]): number {
  let correctCount = 0;
  answers.forEach((answer, index) => {
    if (answer !== null && answer === quizQuestions[index].correctAnswer) {
      correctCount++;
    }
  });
  return Math.round((correctCount / quizQuestions.length) * 100);
}

