import { motion } from 'framer-motion';

interface AnswerOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  questionNumber: number;
}

export default function AnswerOption({ option, index, isSelected, onSelect, questionNumber }: AnswerOptionProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className={`w-full text-left px-6 py-4 rounded-xl mb-3 transition-all duration-200 border ${
        isSelected
          ? 'bg-[#4A90E2] text-white shadow-md border-[#4A90E2] hover:bg-[#4A90E2] hover:text-white'
          : 'bg-white text-quiz-blue-dark hover:bg-quiz-blue-light hover:shadow-sm border-quiz-blue-light'
      }`}
      whileHover={isSelected ? {} : { scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      aria-label={`Question ${questionNumber}, Answer option ${index + 1}: ${option}`}
      aria-pressed={isSelected}
    >
      <span className="font-medium text-base">{option}</span>
    </motion.button>
  );
}

