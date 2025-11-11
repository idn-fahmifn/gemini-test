
import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    
    setIsAnswered(true);
    setSelectedAnswer(option);
    onAnswer(option === question.correctAnswer);
  };
  
  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return "bg-slate-700 hover:bg-slate-600";
    }
    if (option === question.correctAnswer) {
      return "bg-green-600";
    }
    if (option === selectedAnswer) {
      return "bg-red-600";
    }
    return "bg-slate-700 opacity-50";
  };

  return (
    <div className="w-full flex flex-col animate-fade-in">
      <div className="mb-6 text-center">
        <p className="text-indigo-400 font-semibold">
          Question {questionNumber} / {totalQuestions}
        </p>
        <h2 className="mt-2 text-2xl md:text-3xl font-bold" dangerouslySetInnerHTML={{ __html: question.question }}></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-lg text-left text-lg font-medium transition-all duration-300 ${getButtonClass(option)} ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}`}
          >
            {option}
          </button>
        ))}
      </div>
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
      `}</style>
    </div>
  );
};

export default QuestionCard;
