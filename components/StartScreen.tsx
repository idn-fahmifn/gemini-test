
import React, { useState } from 'react';

interface StartScreenProps {
  onStart: (topic: string) => void;
  error: string | null;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, error }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onStart(topic.trim());
    }
  };

  return (
    <div className="w-full text-center flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-4">Welcome!</h2>
      <p className="text-slate-300 mb-8 max-w-md">
        Enter any topic you can think of, and Gemini will create a quiz for you instantly.
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 'Roman History' or 'Quantum Physics'"
          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={!topic.trim()}
          className="w-full mt-4 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          Start Quiz
        </button>
      </form>
      {error && <p className="mt-4 text-red-400">{error}</p>}
    </div>
  );
};

export default StartScreen;
