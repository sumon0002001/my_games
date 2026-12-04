"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [user, setUser] = useState<{ username: string } | null>(null);
  useEffect(() => { fetch("/api/me").then(r => r.json()).then(d => setUser(d.user ?? null)).catch(() => {}); }, []);
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null); window.location.href = "/";
  }
  return <header style={{ borderBottom: "1px solid #202d43", background: "#0b1220" }}>
    <div className="container" style={{ height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
      <Link href="/" style={{ fontWeight: 900, fontSize: 22, letterSpacing: "-1px" }}><span style={{ color: "#a78bfa" }}>Mini</span>Play<span style={{ color: "#a78bfa" }}>.</span></Link>
      <nav style={{ display: "flex", gap: 18, alignItems: "center", fontSize: 14 }}>
        <Link href="/#games" className="muted">Games</Link>
        <Link href="/leaderboard" className="muted">Leaderboard</Link>
        {user ? <><span className="muted">Hi, {user.username}</span><button onClick={logout} className="btn secondary">Log out</button></> : <Link href="/account" className="btn">Sign in</Link>}
      </nav>
    </div>
  </header>;
}
