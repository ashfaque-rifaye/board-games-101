import { getRecommendations } from "@/lib/recommendations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("answers" in body) ||
    typeof (body as Record<string, unknown>).answers !== "object"
  ) {
    return Response.json(
      { error: "Request body must be { answers: Record<string, string> }" },
      { status: 400 }
    );
  }

  const answers = (body as { answers: Record<string, string> }).answers;
  const recommendations = getRecommendations(answers);

  return Response.json({ count: recommendations.length, recommendations });
}
