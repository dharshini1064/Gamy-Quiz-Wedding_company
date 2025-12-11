import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  currentIndex: number;
  totalQuestions: number;
}

export default function ProgressIndicator({ currentIndex, totalQuestions }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-2 mt-4 mb-6" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalQuestions} aria-label={`Question ${currentIndex + 1} of ${totalQuestions}`}>
      {Array.from({ length: totalQuestions }).map((_, index) => (
        <motion.div
          key={index}
          className={`h-0.5 transition-all duration-300 ${
            index === currentIndex
              ? 'bg-quiz-blue-DEFAULT w-12'
              : index < currentIndex
              ? 'bg-quiz-gray-dark w-8'
              : 'bg-transparent w-8 border-t border-b border-quiz-gray-DEFAULT'
          }`}
          initial={{ width: index === currentIndex ? 48 : 32 }}
          animate={{ width: index === currentIndex ? 48 : 32 }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );
}

