import { useReducer, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { quizReducer, calculateScore } from '../utils/quizReducer';
import { quizQuestions } from '../data/quizData';
import QuizCard from './QuizCard';
import ResultsScreen from './ResultsScreen';

export default function Quiz() {
  const [state, dispatch] = useReducer(quizReducer, {
    currentQuestionIndex: 0,
    answers: new Array(quizQuestions.length).fill(null),
    showResults: false,
  });

  const currentQuestion = quizQuestions[state.currentQuestionIndex];
  const selectedAnswer = state.answers[state.currentQuestionIndex];
  const isLastQuestion = state.currentQuestionIndex === quizQuestions.length - 1;
  const canGoNext = selectedAnswer !== null;
  const canGoPrev = state.currentQuestionIndex > 0;

  const handleAnswerSelect = useCallback((answerIndex: number) => {
    dispatch({
      type: 'SELECT_ANSWER',
      questionIndex: state.currentQuestionIndex,
      answerIndex,
    });
  }, [state.currentQuestionIndex]);

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      dispatch({ type: 'SUBMIT_QUIZ' });
    } else {
      dispatch({ type: 'NEXT_QUESTION' });
    }
  }, [isLastQuestion]);

  const handlePrev = useCallback(() => {
    dispatch({ type: 'PREV_QUESTION' });
  }, []);

  const handleRestart = useCallback(() => {
    dispatch({ type: 'RESTART_QUIZ' });
  }, []);

  if (state.showResults) {
    const score = calculateScore(state.answers);
    return <ResultsScreen score={score} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <AnimatePresence mode="wait">
        <QuizCard
          key={state.currentQuestionIndex}
          question={currentQuestion}
          questionIndex={state.currentQuestionIndex}
          totalQuestions={quizQuestions.length}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          onNext={handleNext}
          onPrev={handlePrev}
          canGoNext={canGoNext}
          canGoPrev={canGoPrev}
          isLastQuestion={isLastQuestion}
        />
      </AnimatePresence>
    </div>
  );
}

