"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { games, type GameCategory, type Difficulty, type AgeRange } from "@/lib/games-data";

const difficultyColor: Record<Difficulty, string> = {
  beginner: "bg-emerald-700 text-emerald-100",
  intermediate: "bg-amber-700 text-amber-100",
  advanced: "bg-red-800 text-red-100",
};

const categoryColor: Record<GameCategory, string> = {
  card: "bg-blue-800 text-blue-100",
  board: "bg-purple-800 text-purple-100",
  dice: "bg-yellow-800 text-yellow-100",
  strategy: "bg-indigo-800 text-indigo-100",
  casino: "bg-pink-800 text-pink-100",
  tile: "bg-teal-800 text-teal-100",
};

export default function GamesPage() {
  const [category, setCategory] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [ageRange, setAgeRange] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return games.filter((g) => {
      if (category !== "all" && g.category !== category) return false;
      if (difficulty !== "all" && g.difficulty !== difficulty) return false;
      if (ageRange !== "all" && g.ageRange !== ageRange) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          g.name.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.tags.some((t) => t.includes(q))
        );
      }
      return true;
    });
  }, [category, difficulty, ageRange, search]);

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-white mb-2">All Board Games</h1>
          <p className="text-gray-400">
            Explore our full catalog of games with rules, strategies, and tips.
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-gray-900 rounded-xl p-4 mb-8 flex flex-col sm:flex-row gap-3 flex-wrap">
          <input
            type="search"
            placeholder="Search games…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] bg-gray-800 text-white rounded-lg px-4 py-2 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-gray-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Categories</option>
            <option value="board">Board</option>
            <option value="card">Card</option>
            <option value="dice">Dice</option>
            <option value="strategy">Strategy</option>
            <option value="casino">Casino</option>
            <option value="tile">Tile</option>
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-gray-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Difficulties</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <select
            value={ageRange}
            onChange={(e) => setAgeRange(e.target.value as AgeRange | "all")}
            className="bg-gray-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Ages</option>
            <option value="kids">Kids</option>
            <option value="family">Family</option>
            <option value="adult">Adult</option>
            <option value="all">All</option>
          </select>
        </div>

        {/* Result count */}
        <p className="text-gray-400 text-sm mb-6">
          Showing <span className="text-white font-semibold">{filtered.length}</span> game{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No games match your filters. Try adjusting your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((game) => (
              <div
                key={game.id}
                className="bg-gray-900 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all p-5 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-4xl flex-shrink-0">{game.emoji}</span>
                  <div>
                    <h2 className="text-base font-bold text-white leading-tight">{game.name}</h2>
                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${categoryColor[game.category]}`}>
                        {game.category}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[game.difficulty]}`}>
                        {game.difficulty}
                      </span>
                      <span className="rounded-full px-2 py-0.5 text-xs font-medium bg-gray-700 text-gray-300">
                        {game.ageRange}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-xs flex-1 line-clamp-3 mb-3">
                  {game.description}
                </p>

                {/* Meta */}
                <div className="flex gap-4 text-xs text-gray-500 mb-4">
                  <span>👥 {game.players.min === game.players.max ? game.players.min : `${game.players.min}–${game.players.max}`}</span>
                  <span>⏱ {game.duration}</span>
                </div>

                <Link
                  href={`/games/${game.id}`}
                  className="mt-auto w-full text-center py-2 bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
