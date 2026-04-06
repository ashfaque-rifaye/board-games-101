export const dynamic = "force-static";

export async function GET() {
  const spec = {
    openapi: "3.0.0",
    info: {
      title: "Board Games 101 API",
      version: "1.0.0",
      description:
        "RESTful API for board game rules, strategies, and personalized recommendations.",
    },
    servers: [{ url: "/api" }],
    paths: {
      "/games": {
        get: {
          summary: "List all games",
          operationId: "listGames",
          parameters: [
            {
              name: "category",
              in: "query",
              schema: { type: "string", enum: ["card", "board", "dice", "strategy", "casino", "tile"] },
              description: "Filter by game category",
            },
            {
              name: "difficulty",
              in: "query",
              schema: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
              description: "Filter by difficulty level",
            },
            {
              name: "q",
              in: "query",
              schema: { type: "string" },
              description: "Search query for name, description or tags",
            },
          ],
          responses: {
            "200": {
              description: "A list of games",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      count: { type: "integer" },
                      games: { type: "array", items: { $ref: "#/components/schemas/Game" } },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/games/{id}": {
        get: {
          summary: "Get a single game by ID",
          operationId: "getGame",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
              description: "Game slug ID (e.g. chess, monopoly)",
            },
          ],
          responses: {
            "200": {
              description: "Game details",
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Game" } },
              },
            },
            "404": { description: "Game not found" },
          },
        },
      },
      "/recommendations": {
        post: {
          summary: "Get personalized game recommendations",
          operationId: "getRecommendations",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["answers"],
                  properties: {
                    answers: {
                      type: "object",
                      description:
                        "Map of question ID to selected option label from the quiz",
                      additionalProperties: { type: "string" },
                    },
                  },
                },
              },
            },
          },
          responses: {
            "200": {
              description: "Top 5 recommended games",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      count: { type: "integer" },
                      recommendations: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Game" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        Game: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            category: { type: "string" },
            ageRange: { type: "string" },
            difficulty: { type: "string" },
            players: {
              type: "object",
              properties: {
                min: { type: "integer" },
                max: { type: "integer" },
              },
            },
            duration: { type: "string" },
            description: { type: "string" },
            emoji: { type: "string" },
            rules: { type: "array", items: { type: "string" } },
            strategies: { type: "array", items: { type: "string" } },
            tips: { type: "array", items: { type: "string" } },
            tags: { type: "array", items: { type: "string" } },
            funFacts: { type: "array", items: { type: "string" } },
          },
        },
      },
    },
  };

  return Response.json(spec);
}
