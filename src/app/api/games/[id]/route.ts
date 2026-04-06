import { getGameById } from "@/lib/games-data";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = getGameById(id);

  if (!game) {
    return Response.json({ error: "Game not found" }, { status: 404 });
  }

  return Response.json(game);
}
