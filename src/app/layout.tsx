import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import AdSenseScript from "@/components/AdSenseScript";

export const metadata: Metadata = {
  title: { default: "MiniPlay Games – Free Online Mini Games", template: "%s | MiniPlay" },
  description: "Play free browser games, daily word puzzles, number games and typing challenges.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AdSenseScript/><Header/>{children}<footer className="container muted" style={{padding:"36px 0",fontSize:12,borderTop:"1px solid #202d43",marginTop:60}}>© {new Date().getFullYear()} MiniPlay Games · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></footer></body></html>;
}
