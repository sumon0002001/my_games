export const games = [
  { slug: "2048", title: "2048 Number Puzzle", category: "Puzzle", description: "Slide matching tiles together and reach 2048.", color: "violet", badge: "Popular", emoji: "🔢" },
  { slug: "word-guess", title: "Word Guess", category: "Word", description: "Find the hidden five-letter word in six tries.", color: "emerald", badge: "Daily", emoji: "🔤" },
  { slug: "typing-speed", title: "Typing Speed Test", category: "Skill", description: "Test your words per minute and accuracy.", color: "amber", badge: "Practice", emoji: "⌨️" }
] as const;

export type GameSlug = typeof games[number]["slug"];
export const isGameSlug = (value: string): value is GameSlug =>
  games.some((game) => game.slug === value);
