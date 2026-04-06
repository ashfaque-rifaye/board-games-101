import { games } from "@/lib/games-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const difficulty = searchParams.get("difficulty");
  const q = searchParams.get("q");

  let filtered = games;

  if (category) {
    filtered = filtered.filter((g) => g.category === category);
  }
  if (difficulty) {
    filtered = filtered.filter((g) => g.difficulty === difficulty);
  }
  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter(
      (g) =>
        g.name.toLowerCase().includes(query) ||
        g.description.toLowerCase().includes(query) ||
        g.tags.some((t) => t.includes(query))
    );
  }

  return Response.json({ count: filtered.length, games: filtered });
}
