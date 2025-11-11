
import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
    const percentage = Math.round((score / totalQuestions) * 100);

    const getFeedback = () => {
        if (percentage === 100) return "Perfect Score! You're a genius!";
        if (percentage >= 80) return "Excellent! You really know your stuff.";
        if (percentage >= 50) return "Good job! A solid performance.";
        return "Nice try! Keep learning and try again.";
    }

  return (
    <div className="w-full text-center flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
      <p className="text-xl text-slate-300 mb-6">You scored</p>
      <div className="relative w-40 h-40 flex items-center justify-center mb-6">
          <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                  className="text-slate-700"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="45"
                  cx="50"
                  cy="50"
              />
              <circle
                  className="text-indigo-500"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={(2 * Math.PI * 45) - (percentage / 100) * (2 * Math.PI * 45)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="45"
                  cx="50"
                  cy="50"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s ease-out' }}
              />
          </svg>
           <span className="absolute text-4xl font-bold text-white">{score}/{totalQuestions}</span>
      </div>
      <p className="text-2xl font-semibold text-slate-200 mb-8">{getFeedback()}</p>
      <button
        onClick={onRestart}
        className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all"
      >
        Play Again
      </button>
    </div>
  );
};

export default ResultsScreen;
