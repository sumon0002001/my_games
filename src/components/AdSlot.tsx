"use client";

import { useEffect } from "react";

declare global {
  interface Window { adsbygoogle?: unknown[] }
}

export default function AdSlot({ slot, label = "Advertisement" }: { slot?: string; label?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  useEffect(() => {
    if (!client || !slot) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* Ad blocker or script unavailable */ }
  }, [client, slot]);

  if (!client || !slot) {
    return <div className="panel muted" style={{ minHeight: 90, display: "grid", placeItems: "center", padding: 16, fontSize: 12 }}>
      {label} · Ad space (configure AdSense after approval)
    </div>;
  }
  return <ins className="adsbygoogle" style={{ display: "block", minHeight: 90 }}
    data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />;
}
