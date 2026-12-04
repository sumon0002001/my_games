import Link from "next/link";
import type { games } from "@/lib/games";

type Game = typeof games[number];
export default function GameCard({ game }: { game: Game }) {
  return <Link href={`/games/${game.slug}`} className="panel game-card" style={{ display: "block", padding: 20 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 42 }}>{game.emoji}</span>
      <span style={{ color: "#c4b5fd", background: "#31245a", borderRadius: 20, padding: "5px 10px", fontSize: 11 }}>{game.badge}</span>
    </div>
    <div style={{ marginTop: 18, fontWeight: 800, fontSize: 18 }}>{game.title}</div>
    <p className="muted" style={{ fontSize: 13, lineHeight: 1.6, minHeight: 42 }}>{game.description}</p>
    <div style={{ color: "#c4b5fd", fontSize: 13, fontWeight: 700 }}>Play now →</div>
  </Link>;
}
