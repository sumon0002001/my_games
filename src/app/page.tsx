import GameCard from "@/components/GameCard";
import AdSlot from "@/components/AdSlot";
import { games } from "@/lib/games";

export default function Home() {
  return <main className="container">
    <section style={{padding:"70px 0 50px",textAlign:"center"}}>
      <div style={{color:"#c4b5fd",fontWeight:800,fontSize:12,letterSpacing:3}}>YOUR DAILY DOSE OF FUN</div>
      <h1 style={{fontSize:"clamp(38px,7vw,68px)",lineHeight:1.05,letterSpacing:-3,margin:"18px 0"}}>Play. Challenge.<br/><span style={{color:"#a78bfa"}}>Win.</span></h1>
      <p className="muted" style={{maxWidth:560,margin:"0 auto 25px",lineHeight:1.7}}>Quick, free games to sharpen your mind, beat your best score and challenge your friends. No downloads required.</p>
      <a className="btn" href="#games">Explore games ↓</a>
    </section>
    <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} label="Homepage banner"/>
    <section id="games" style={{paddingTop:48}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginBottom:18}}><div><div style={{color:"#a78bfa",fontSize:12,fontWeight:800}}>PICK YOUR CHALLENGE</div><h2 style={{fontSize:28,margin:"7px 0"}}>Popular games</h2></div><a className="muted" href="/leaderboard">Leaderboard →</a></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:16}}>{games.map(game=><GameCard key={game.slug} game={game}/>)}</div>
    </section>
    <section className="panel" style={{padding:24,marginTop:42,display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap"}}><div><h2 style={{fontSize:22,margin:"0 0 7px"}}>Ready to beat your best?</h2><p className="muted" style={{margin:0,fontSize:13}}>Create a free account to save scores and appear on the leaderboard.</p></div><a href="/account" className="btn">Join MiniPlay</a></section>
  </main>;
}
