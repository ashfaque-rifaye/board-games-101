import Link from "next/link";
import { games } from "@/lib/games-data";

const featured = games.slice(0, 6);

const categoryCards = [
  { label: "Card Games", emoji: "🃏", desc: "Poker, Blackjack, Uno, Bridge & more", href: "/games?category=card" },
  { label: "Board Games", emoji: "♟️", desc: "Chess, Catan, Risk, Monopoly & more", href: "/games?category=board" },
  { label: "Strategy Games", emoji: "🧠", desc: "Deep thinking, planning & tactics", href: "/games?difficulty=advanced" },
  { label: "Casino Games", emoji: "🎰", desc: "Blackjack, Poker & classic gambling", href: "/games?category=casino" },
];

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

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Master Every Game,{" "}
            <span className="text-indigo-300">Win Every Table</span>
          </h1>
          <p className="text-lg sm:text-xl text-indigo-200 mb-10 max-w-2xl mx-auto">
            Comprehensive rules, winning strategies, and expert tips for 16+ board games.
            Find your perfect game with our personalized recommendation quiz.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/games"
              className="px-8 py-3 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors shadow-lg"
            >
              Browse Games
            </Link>
            <Link
              href="/recommendations"
              className="px-8 py-3 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-400 transition-colors shadow-lg"
            >
              Get Recommendations
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-indigo-800 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-white">
          {[
            { value: "16+", label: "Games Covered" },
            { value: "3", label: "Difficulty Levels" },
            { value: "Strategy Guides", label: "For Every Game" },
            { value: "AI-Ready", label: "OpenAPI Integration" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-indigo-200">{s.value}</p>
              <p className="text-sm text-indigo-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-2">Featured Games</h2>
          <p className="text-gray-400 mb-8">Start with some of the most beloved games of all time.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((game) => (
              <div
                key={game.id}
                className="bg-gray-900 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{game.emoji}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{game.name}</h3>
                    <div className="flex gap-1 flex-wrap mt-1">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${categoryColor[game.category] ?? "bg-gray-700 text-gray-200"}`}>
                        {game.category}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[game.difficulty]}`}>
                        {game.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm flex-1 line-clamp-3">{game.description}</p>
                <Link
                  href={`/games/${game.id}`}
                  className="mt-4 inline-block text-center text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/games"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-500 transition-colors"
            >
              View All 16 Games
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-2">Browse by Category</h2>
          <p className="text-gray-400 mb-8">Find games that match your style.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryCards.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 hover:-translate-y-1 transition-all text-center shadow-md"
              >
                <div className="text-5xl mb-3">{c.emoji}</div>
                <h3 className="text-lg font-bold text-white mb-1">{c.label}</h3>
                <p className="text-sm text-gray-400">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-900 to-indigo-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Not sure what to play?
          </h2>
          <p className="text-indigo-200 mb-8 text-lg">
            Take our 5-question quiz and get personalized game recommendations tailored to
            your group, play style, and experience level.
          </p>
          <Link
            href="/recommendations"
            className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-colors shadow-lg text-lg"
          >
            🎯 Start the Quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
