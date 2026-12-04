"use client";
import { useState } from "react";

export default function ScoreSubmit({ game, score }: { game: string; score: number }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/scores", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ game, points: score }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save score.");
      setMessage("Score saved to your account!");
    } catch (e) { setMessage(e instanceof Error ? e.message : "Please sign in to save scores."); }
    finally { setBusy(false); }
  }
  return <div style={{ marginTop: 14 }}>
    <button className="btn" onClick={save} disabled={busy || score <= 0}>{busy ? "Saving…" : "Save score"}</button>
    {message && <span className="muted" style={{ marginLeft: 12, fontSize: 12 }}>{message}</span>}
  </div>;
}
