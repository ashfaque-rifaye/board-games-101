"use client";

import Link from "next/link";
import { useState } from "react";
import { quizQuestions, getRecommendations } from "@/lib/recommendations";
import { type Game } from "@/lib/games-data";

const difficultyColor: Record<string, string> = {
  beginner: "bg-emerald-700 text-emerald-100",
  intermediate: "bg-amber-700 text-amber-100",
  advanced: "bg-red-800 text-red-100",
};

const categoryColor: Record<string, string> = {
  card: "bg-blue-800 text-blue-100",
  board: "bg-purple-800 text-purple-100",
  dice: "bg-yellow-800 text-yellow-100",
  strategy: "bg-indigo-800 text-indigo-100",
  casino: "bg-pink-800 text-pink-100",
  tile: "bg-teal-800 text-teal-100",
};

export default function RecommendationsPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Game[] | null>(null);

  const currentQuestion = quizQuestions[step];
  const totalSteps = quizQuestions.length;
  const progress = (step / totalSteps) * 100;

  function handleOption(option: string) {
    const updated = { ...answers, [currentQuestion.id]: option };
    setAnswers(updated);

    if (step + 1 < totalSteps) {
      setStep(step + 1);
    } else {
      setResults(getRecommendations(updated));
    }
  }

  function retake() {
    setStep(0);
    setAnswers({});
    setResults(null);
  }

  if (results) {
    return (
      <div className="min-h-screen bg-gray-950 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-white mb-3">🎯 Your Recommendations</h1>
            <p className="text-gray-400">
              Based on your answers, here are the top games you should try:
            </p>
          </div>

          <div className="space-y-5 mb-10">
            {results.map((game, i) => (
              <div
                key={game.id}
                className="bg-gray-900 rounded-2xl p-6 flex items-start gap-5 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span className="text-5xl flex-shrink-0">{game.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-gray-500 text-sm font-bold">#{i + 1}</span>
                    <h2 className="text-xl font-bold text-white">{game.name}</h2>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${categoryColor[game.category] ?? "bg-gray-700 text-gray-200"}`}>
                      {game.category}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[game.difficulty]}`}>
                      {game.difficulty}
                    </span>
                    <span className="rounded-full px-2 py-0.5 text-xs font-medium bg-gray-700 text-gray-300">
                      👥 {game.players.min === game.players.max ? game.players.min : `${game.players.min}–${game.players.max}`}
                    </span>
                    <span className="rounded-full px-2 py-0.5 text-xs font-medium bg-gray-700 text-gray-300">
                      ⏱ {game.duration}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{game.description}</p>
                  <Link
                    href={`/games/${game.id}`}
                    className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    View Rules & Strategies →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center space-x-4">
            <button
              onClick={retake}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors"
            >
              🔄 Retake Quiz
            </button>
            <Link
              href="/games"
              className="inline-block px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors"
            >
              Browse All Games
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-3">Find Your Perfect Game</h1>
          <p className="text-gray-400">Answer 5 quick questions to get personalized recommendations.</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Question {step + 1} of {totalSteps}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-gray-900 rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-8">{currentQuestion.text}</h2>
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.label}
                onClick={() => handleOption(option.label)}
                className="w-full text-left px-6 py-4 rounded-xl bg-gray-800 hover:bg-indigo-700 text-gray-200 hover:text-white font-medium transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Back option */}
        {step > 0 && (
          <div className="text-center mt-6">
            <button
              onClick={() => setStep(step - 1)}
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              ← Go back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
