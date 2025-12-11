import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Question } from '../types/quiz';
import ProgressIndicator from './ProgressIndicator';
import AnswerOption from './AnswerOption';

interface QuizCardProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswerSelect: (answerIndex: number) => void;
  onNext: () => void;
  onPrev: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  isLastQuestion: boolean;
}

export default function QuizCard({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrev,
  canGoNext,
  canGoPrev,
  isLastQuestion,
}: QuizCardProps) {
  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && canGoNext) {
        onNext();
      } else if (e.key === 'ArrowLeft' && canGoPrev) {
        onPrev();
      } else if (e.key >= '1' && e.key <= '3') {
        const answerIndex = parseInt(e.key) - 1;
        if (answerIndex < question.options.length) {
          onAnswerSelect(answerIndex);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [canGoNext, canGoPrev, onNext, onPrev, onAnswerSelect, question.options.length]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl shadow-quiz-lg p-8 md:p-12 max-w-2xl w-full mx-auto relative"
    >
      {/* Header */}
      <header className="text-center mb-4">
        <h1 className="text-4xl md:text-5xl font-serif text-quiz-blue-dark mb-2 font-bold">
          Test Your Knowledge
        </h1>
        <p className="text-quiz-gray-dark text-sm md:text-base font-normal">
          Answer all questions to see your results
        </p>
      </header>

      {/* Progress Indicator */}
      <ProgressIndicator currentIndex={questionIndex} totalQuestions={totalQuestions} />

      {/* Question */}
      <div className="mb-6">
        <div className="question-gradient rounded-lg px-6 py-4 mb-6 shadow-sm">
          <h2 id={`question-${question.id}`} className="text-quiz-blue-dark font-semibold text-lg md:text-xl">
            {question.id}. {question.question}
          </h2>
        </div>

        {/* Answer Options */}
        <div className="space-y-3" role="radiogroup" aria-labelledby={`question-${question.id}`}>
          {question.options.map((option, index) => (
            <AnswerOption
              key={index}
              option={option}
              index={index}
              isSelected={selectedAnswer === index}
              onSelect={() => onAnswerSelect(index)}
              questionNumber={question.id}
            />
          ))}
        </div>
        <p className="text-xs text-quiz-gray-DEFAULT mt-2 text-center" aria-live="polite">
          Press 1-3 to select an answer, or use arrow keys to navigate
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-end gap-3 mt-8">
        <motion.button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
            canGoPrev
              ? 'bg-quiz-gray-light text-quiz-blue-dark hover:bg-quiz-gray-DEFAULT hover:text-white'
              : 'bg-quiz-gray-light text-quiz-gray-DEFAULT cursor-not-allowed opacity-50'
          }`}
          whileHover={canGoPrev ? { scale: 1.05 } : {}}
          whileTap={canGoPrev ? { scale: 0.95 } : {}}
          aria-label="Previous question"
          aria-disabled={!canGoPrev}
        >
          <span className="text-xl font-bold">←</span>
        </motion.button>

        {isLastQuestion ? (
          <motion.button
            type="button"
            onClick={onNext}
            disabled={selectedAnswer === null}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
              selectedAnswer !== null
                ? 'bg-quiz-blue-light text-quiz-blue-dark hover:bg-quiz-blue-DEFAULT hover:text-white shadow-md'
                : 'bg-quiz-gray-light text-quiz-gray-DEFAULT cursor-not-allowed opacity-50'
            }`}
            whileHover={selectedAnswer !== null ? { scale: 1.05 } : {}}
            whileTap={selectedAnswer !== null ? { scale: 0.95 } : {}}
            aria-label="Submit quiz"
            aria-disabled={selectedAnswer === null}
          >
            Submit
          </motion.button>
        ) : (
          <motion.button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
              canGoNext
                ? 'bg-quiz-blue-DEFAULT text-white hover:bg-quiz-blue-dark shadow-md'
                : 'bg-quiz-gray-light text-quiz-gray-DEFAULT cursor-not-allowed opacity-50'
            }`}
            whileHover={canGoNext ? { scale: 1.05 } : {}}
            whileTap={canGoNext ? { scale: 0.95 } : {}}
            aria-label="Next question"
            aria-disabled={!canGoNext}
          >
            <span className="text-xl font-bold">→</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

