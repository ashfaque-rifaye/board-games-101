# 🎲 Board Games 101 — Your Ultimate Game Guide

A comprehensive board games knowledge base built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Covers 16+ games with rules, strategies, tips, and a personalized recommendation quiz. Includes an AI-ready REST API with OpenAPI spec.

---

## Features

- **16+ Games** — Chess, Checkers, Backgammon, Monopoly, Scrabble, Poker, Blackjack, Solitaire, Uno, Exploding Kittens, Catan, Risk, Rummy, Bridge, Go, Bingo
- **Detailed Game Pages** — Rules, winning strategies, beginner tips, fun facts, and related games
- **Games Catalog** — Filter by category, difficulty, age range, and search
- **Personalized Quiz** — 5-question quiz that recommends the top 5 games for you
- **REST API** — Three endpoints for AI plugin and third-party integration
- **OpenAPI 3.0 Spec** — Ready for ChatGPT plugin or other AI assistant integration
- **Responsive Design** — Mobile-first with Tailwind CSS v4
- **Dark Mode** — Full dark theme throughout

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Runtime | React 19 |
| Font | Geist (via next/font) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Navbar + Footer
│   ├── page.tsx                # Home page
│   ├── about/page.tsx          # About page
│   ├── games/
│   │   ├── page.tsx            # Games catalog (filterable)
│   │   └── [id]/page.tsx       # Individual game detail page
│   ├── recommendations/page.tsx # Interactive quiz + results
│   └── api/
│       ├── games/route.ts       # GET /api/games
│       ├── games/[id]/route.ts  # GET /api/games/:id
│       ├── recommendations/route.ts  # POST /api/recommendations
│       └── openapi.json/route.ts    # GET /api/openapi.json
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
└── lib/
    ├── games-data.ts           # All 16 game objects + helpers
    └── recommendations.ts      # Quiz questions + scoring logic
public/
└── .well-known/
    └── ai-plugin.json          # ChatGPT plugin manifest
```

---

## API Endpoints

### `GET /api/games`

Returns all games. Supports optional query parameters:

| Parameter | Type | Description |
|-----------|------|-------------|
| `category` | string | Filter by `card`, `board`, `dice`, `strategy`, `casino`, or `tile` |
| `difficulty` | string | Filter by `beginner`, `intermediate`, or `advanced` |
| `q` | string | Search by name, description, or tags |

**Example:**
```
GET /api/games?category=card&difficulty=beginner
```

---

### `GET /api/games/:id`

Returns a single game by its slug ID.

**Example:**
```
GET /api/games/chess
```

---

### `POST /api/recommendations`

Accepts quiz answers and returns top 5 recommended games.

**Request Body:**
```json
{
  "answers": {
    "group": "Family (including kids)",
    "duration": "20-60 minutes",
    "theme": "Classic / timeless",
    "difficulty": "Very simple — pick up and play",
    "element": "A mix of strategy and luck"
  }
}
```

**Response:**
```json
{
  "count": 5,
  "recommendations": [ ... ]
}
```

---

### `GET /api/openapi.json`

Returns the full OpenAPI 3.0 specification for all endpoints.

---

## AI Plugin Integration

Board Games 101 is compatible with **ChatGPT plugins** and other AI assistants.

- **Plugin manifest:** `/.well-known/ai-plugin.json`
- **OpenAPI spec:** `/api/openapi.json`

To register as a ChatGPT plugin, point the plugin URL to your deployed domain and ChatGPT will discover the manifest automatically.

---

## License

MIT — free to use, modify, and distribute.
