import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getGameById, getRelatedGames, type GameCategory, type Difficulty } from "@/lib/games-data";

export function generateStaticParams() {
  return games.map((g) => ({ id: g.id }));
}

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

export default async function GameDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  const related = getRelatedGames(game);

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/games" className="hover:text-gray-300 transition-colors">Games</Link>
          <span>/</span>
          <span className="text-gray-300">{game.name}</span>
        </nav>

        {/* Title */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-8 shadow-lg">
          <div className="flex items-center gap-6 mb-4">
            <span className="text-7xl">{game.emoji}</span>
            <div>
              <h1 className="text-4xl font-extrabold text-white mb-3">{game.name}</h1>
              <div className="flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${categoryColor[game.category]}`}>
                  {game.category}
                </span>
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${difficultyColor[game.difficulty]}`}>
                  {game.difficulty}
                </span>
                <span className="rounded-full px-3 py-1 text-sm font-medium bg-gray-700 text-gray-300">
                  {game.ageRange}
                </span>
              </div>
            </div>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed">{game.description}</p>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 rounded-xl p-5 text-center">
            <p className="text-3xl font-bold text-indigo-400 mb-1">
              {game.players.min === game.players.max
                ? game.players.min
                : `${game.players.min}–${game.players.max}`}
            </p>
            <p className="text-sm text-gray-400">Players</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 text-center">
            <p className="text-3xl font-bold text-indigo-400 mb-1">{game.duration}</p>
            <p className="text-sm text-gray-400">Duration</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 text-center">
            <p className="text-3xl font-bold text-indigo-400 mb-1 capitalize">{game.difficulty}</p>
            <p className="text-sm text-gray-400">Difficulty</p>
          </div>
        </div>

        {/* Rules */}
        <section className="bg-gray-900 rounded-2xl p-8 mb-6 shadow-md">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            📜 Rules
          </h2>
          <ol className="space-y-3">
            {game.rules.map((rule, i) => (
              <li key={i} className="flex gap-3 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 bg-indigo-700 text-indigo-100 rounded-full flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Strategies */}
        <section className="bg-gray-900 rounded-2xl p-8 mb-6 shadow-md">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            ♟️ Strategies
          </h2>
          <ul className="space-y-3">
            {game.strategies.map((s, i) => (
              <li key={i} className="flex gap-3 text-gray-300">
                <span className="text-indigo-400 flex-shrink-0 mt-0.5">→</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tips */}
        <section className="bg-gray-900 rounded-2xl p-8 mb-6 shadow-md">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            💡 Tips for Beginners
          </h2>
          <ul className="space-y-3">
            {game.tips.map((tip, i) => (
              <li key={i} className="flex gap-3 text-gray-300">
                <span className="text-amber-400 flex-shrink-0">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Fun Facts */}
        <section className="bg-gray-900 rounded-2xl p-8 mb-8 shadow-md">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            🎉 Fun Facts
          </h2>
          <ul className="space-y-4">
            {game.funFacts.map((fact, i) => (
              <li key={i} className="bg-gray-800 rounded-xl p-4 text-gray-300 text-sm">
                <span className="text-indigo-400 font-bold mr-2">#{i + 1}</span>
                {fact}
              </li>
            ))}
          </ul>
        </section>

        {/* Related games */}
        {related.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-5">Related Games</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/games/${r.id}`}
                  className="bg-gray-900 rounded-xl p-5 hover:bg-gray-800 hover:-translate-y-1 transition-all flex items-center gap-3"
                >
                  <span className="text-3xl">{r.emoji}</span>
                  <div>
                    <p className="text-white font-semibold text-sm">{r.name}</p>
                    <p className="text-gray-400 text-xs capitalize">{r.difficulty}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back button */}
        <div className="text-center">
          <Link
            href="/games"
            className="inline-block px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors font-semibold"
          >
            ← Back to Games
          </Link>
        </div>
      </div>
    </div>
  );
}
