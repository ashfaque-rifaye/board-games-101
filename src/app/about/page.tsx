import Link from "next/link";

const steps = [
  {
    number: "1",
    title: "Browse the Catalog",
    desc: "Explore 16+ games filtered by category, difficulty, or age range.",
  },
  {
    number: "2",
    title: "Take the Quiz",
    desc: "Answer 5 short questions about your play style and group.",
  },
  {
    number: "3",
    title: "Get Personalized Picks",
    desc: "Receive tailored game recommendations with full rules and strategies.",
  },
];

const endpoints = [
  { method: "GET", path: "/api/games", desc: "List all games. Supports ?category=, ?difficulty=, ?q= query params." },
  { method: "GET", path: "/api/games/:id", desc: "Get full details for a single game by slug ID." },
  { method: "POST", path: "/api/recommendations", desc: "Submit quiz answers and receive top 5 game recommendations." },
  { method: "GET", path: "/api/openapi.json", desc: "OpenAPI 3.0 specification for AI plugin integration." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Mission */}
        <section className="mb-16 text-center">
          <div className="text-6xl mb-6">🎲</div>
          <h1 className="text-4xl font-extrabold text-white mb-4">About Board Games 101</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            Board Games 101 is a free, open knowledge base dedicated to helping people of all ages
            discover, learn, and enjoy board games. Whether you&apos;re a first-time player or a
            seasoned strategist, our guides give you everything you need to play confidently.
          </p>
          <p className="text-gray-400 leading-relaxed">
            We believe every person deserves access to clear, accurate game rules and strategies —
            without subscriptions, ads, or paywalls.
          </p>
        </section>

        {/* How it works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="bg-gray-900 rounded-2xl p-6 text-center shadow-md">
                <div className="w-12 h-12 bg-indigo-700 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* API / AI Integration */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">AI Plugin Integration</h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Board Games 101 exposes a public REST API that is compatible with ChatGPT plugins and
            other AI assistants. An OpenAPI 3.0 spec and a{" "}
            <Link href="/.well-known/ai-plugin.json" className="text-indigo-400 hover:text-indigo-300">
              plugin manifest
            </Link>{" "}
            are available for seamless integration.
          </p>

          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-md">
            <div className="px-6 py-3 bg-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              API Endpoints
            </div>
            <div className="divide-y divide-gray-800">
              {endpoints.map((ep) => (
                <div key={ep.path} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs font-bold font-mono flex-shrink-0 ${ep.method === "GET" ? "bg-emerald-800 text-emerald-200" : "bg-blue-800 text-blue-200"}`}>
                    {ep.method}
                  </span>
                  <code className="text-indigo-300 text-sm font-mono">{ep.path}</code>
                  <span className="text-gray-400 text-sm sm:ml-auto">{ep.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Built with */}
        <section className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Built With</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "App Router"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-gray-900 border border-gray-700 text-gray-300 rounded-xl text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/games"
            className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors"
          >
            Start Exploring Games →
          </Link>
        </div>
      </div>
    </div>
  );
}
