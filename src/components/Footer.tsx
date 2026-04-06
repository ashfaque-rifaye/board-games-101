import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold text-white mb-2">🎲 Board Games 101</p>
            <p className="text-sm text-gray-400">
              Your ultimate guide to board games — rules, strategies, and personalized
              recommendations for every player.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-white transition-colors">
                  Games Catalog
                </Link>
              </li>
              <li>
                <Link href="/recommendations" className="hover:text-white transition-colors">
                  Recommendations Quiz
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* API */}
          <div>
            <p className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              AI Integration
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/api/games" className="hover:text-white transition-colors">
                  GET /api/games
                </Link>
              </li>
              <li>
                <Link href="/api/recommendations" className="hover:text-white transition-colors">
                  POST /api/recommendations
                </Link>
              </li>
              <li>
                <Link href="/api/openapi.json" className="hover:text-white transition-colors">
                  OpenAPI Spec
                </Link>
              </li>
              <li>
                <Link
                  href="/.well-known/ai-plugin.json"
                  className="hover:text-white transition-colors"
                >
                  AI Plugin Manifest
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © 2025 Board Games 101. Built with Next.js, TypeScript &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
