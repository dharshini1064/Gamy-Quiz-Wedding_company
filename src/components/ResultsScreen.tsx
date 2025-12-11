import { motion } from 'framer-motion';

interface ResultsScreenProps {
  score: number;
  onRestart: () => void;
}

export default function ResultsScreen({ score, onRestart }: ResultsScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-4"
    >
      <div className="text-center w-full max-w-md">
        {/* Keep Learning Badge */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block bg-quiz-gray-light rounded-lg px-4 py-2 mb-8"
        >
          <span className="text-quiz-gray-dark font-medium text-sm md:text-base">Keep Learning!</span>
        </motion.div>

        {/* Score Display */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-serif text-quiz-teal mb-6 italic font-normal">
            Your Final score is
          </h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
            className="flex items-baseline justify-center gap-1"
          >
            <span className="text-8xl md:text-9xl font-serif font-bold text-quiz-teal leading-none">
              {score}
            </span>
            <span className="text-5xl md:text-6xl font-serif font-bold text-quiz-teal leading-none">%</span>
          </motion.div>
        </motion.div>

        {/* Start Again Button */}
        <motion.button
          type="button"
          onClick={onRestart}
          className="bg-quiz-blue-light text-quiz-blue-dark px-8 py-3 rounded-lg font-medium text-base md:text-lg hover:bg-quiz-blue-DEFAULT hover:text-white shadow-md transition-all duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Start quiz again"
        >
          Start Again
        </motion.button>
      </div>
    </motion.div>
  );
}

