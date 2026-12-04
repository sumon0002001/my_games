import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { games, isGameSlug } from "@/lib/games";
import Game2048 from "@/components/games/Game2048";
import WordGuess from "@/components/games/WordGuess";
import TypingTest from "@/components/games/TypingTest";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams(){return games.map(g=>({slug:g.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const game=games.find(g=>g.slug===slug);return {title:game?.title??"Game",description:game?.description};
}
export default async function GamePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!isGameSlug(slug))notFound();const game=games.find(g=>g.slug===slug)!;
 return <main className="container" style={{maxWidth:820,paddingTop:38}}>
  <a href="/" className="muted" style={{fontSize:13}}>← All games</a>
  <div style={{margin:"22px 0"}}><div style={{color:"#a78bfa",fontSize:12,fontWeight:800}}>{game.category.toUpperCase()} · FREE BROWSER GAME</div><h1 style={{fontSize:34,margin:"8px 0"}}>{game.emoji} {game.title}</h1><p className="muted">{game.description}</p></div>
  <section className="panel" style={{padding:22}}>{slug==="2048"?<Game2048/>:slug==="word-guess"?<WordGuess/>:<TypingTest/>}</section>
  <div style={{marginTop:22}}><AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME} label="Game page ad"/></div>
  <section style={{padding:"28px 0"}}><h2 style={{fontSize:20}}>How to play</h2><p className="muted" style={{lineHeight:1.7,fontSize:14}}>{slug==="2048"?"Use arrow keys to move tiles. Matching numbers merge. Reach 2048 to win.":slug==="word-guess"?"Guess the five-letter word in six attempts. Colors show how close your guess is.":"Type the displayed sentence as quickly and accurately as possible. Your words per minute is your score."}</p></section>
 </main>;
}
