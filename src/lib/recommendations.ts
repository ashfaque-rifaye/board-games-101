import { games, type Game } from "./games-data";

export interface QuizOption {
  label: string;
  values: string[];
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "group",
    text: "Who will you typically be playing with?",
    options: [
      { label: "Just myself (solo)", values: ["solo"] },
      { label: "Two players", values: ["two-player"] },
      { label: "Family (including kids)", values: ["family-friendly"] },
      { label: "Friends or game night group", values: ["casual", "competitive"] },
      { label: "Serious / competitive players", values: ["competitive"] },
    ],
  },
  {
    id: "duration",
    text: "How long do you want a typical session to last?",
    options: [
      { label: "Under 20 minutes", values: ["quick"] },
      { label: "20–60 minutes", values: ["casual"] },
      { label: "1–2 hours", values: ["strategy"] },
      { label: "3+ hours, the longer the better", values: ["war", "competitive"] },
    ],
  },
  {
    id: "theme",
    text: "What kind of theme or style appeals to you most?",
    options: [
      { label: "Classic / timeless", values: ["classic"] },
      { label: "Words or trivia", values: ["word-game", "educational"] },
      { label: "Luck and social fun", values: ["luck", "social"] },
      { label: "Trading and economics", values: ["trading", "economic"] },
      { label: "War / conquest / domination", values: ["war"] },
      { label: "Humor and chaos", values: ["humor"] },
    ],
  },
  {
    id: "difficulty",
    text: "How complex do you want the rules to be?",
    options: [
      { label: "Very simple — pick up and play", values: ["beginner"] },
      { label: "Some rules but nothing overwhelming", values: ["intermediate"] },
      { label: "Deep and complex — I love learning systems", values: ["advanced"] },
    ],
  },
  {
    id: "element",
    text: "What's more important to you?",
    options: [
      { label: "Pure strategy — minimal luck", values: ["strategy", "two-player"] },
      { label: "A mix of strategy and luck", values: ["casual", "trading"] },
      { label: "Mostly luck — relaxed fun", values: ["luck", "social"] },
      { label: "Bluffing and reading people", values: ["bluffing", "gambling"] },
      { label: "Teamwork / partnerships", values: ["partnership"] },
    ],
  },
];

export function getRecommendations(
  answers: Record<string, string>
): Game[] {
  const selectedValues = Object.values(answers).flatMap((answerId) => {
    for (const q of quizQuestions) {
      const opt = q.options.find((o) => o.label === answerId);
      if (opt) return opt.values;
    }
    return [];
  });

  const difficultyAnswer = (() => {
    const diffQ = quizQuestions.find((q) => q.id === "difficulty");
    const chosen = answers["difficulty"];
    if (!diffQ || !chosen) return null;
    const opt = diffQ.options.find((o) => o.label === chosen);
    if (!opt) return null;
    return opt.values[0] as "beginner" | "intermediate" | "advanced";
  })();

  const scored = games.map((game) => {
    let score = 0;
    for (const tag of game.tags) {
      if (selectedValues.includes(tag)) score += 2;
    }
    if (difficultyAnswer && game.difficulty === difficultyAnswer) score += 3;
    return { game, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((s) => s.game);
}
