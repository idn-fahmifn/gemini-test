
import React, { useState, useCallback } from 'react';
import { generateQuiz } from './services/geminiService';
import { Question, GameState } from './types';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import ResultsScreen from './components/ResultsScreen';
import Spinner from './components/Spinner';
import { TOTAL_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.NOT_STARTED);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startQuiz = useCallback(async (topic: string) => {
    setGameState(GameState.LOADING);
    setError(null);
    try {
      const newQuestions = await generateQuiz(topic, TOTAL_QUESTIONS);
      if (newQuestions.length < TOTAL_QUESTIONS) {
        throw new Error("Failed to generate enough questions. Please try a different topic.");
      }
      setQuestions(newQuestions);
      setScore(0);
      setCurrentQuestionIndex(0);
      setGameState(GameState.IN_PROGRESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState(GameState.NOT_STARTED);
    }
  }, []);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      const nextQuestionIndex = currentQuestionIndex + 1;
      if (nextQuestionIndex < questions.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
      } else {
        setGameState(GameState.COMPLETED);
      }
    }, 1200); // Wait for feedback animation
  };

  const restartQuiz = () => {
    setGameState(GameState.NOT_STARTED);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setError(null);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.LOADING:
        return <Spinner />;
      case GameState.IN_PROGRESS:
        return (
          <QuestionCard
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={TOTAL_QUESTIONS}
            onAnswer={handleAnswer}
          />
        );
      case GameState.COMPLETED:
        return (
          <ResultsScreen
            score={score}
            totalQuestions={TOTAL_QUESTIONS}
            onRestart={restartQuiz}
          />
        );
      case GameState.NOT_STARTED:
      default:
        return <StartScreen onStart={startQuiz} error={error} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-900 to-gray-900 text-slate-100">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">
            Interactive Gemini Quiz
          </h1>
          <p className="mt-2 text-slate-400">Test your knowledge on any topic!</p>
        </header>
        <main className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 min-h-[30rem] flex items-center justify-center border border-slate-700">
            {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
