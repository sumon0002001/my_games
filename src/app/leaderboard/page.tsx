import { db } from "@/lib/db";
import { games } from "@/lib/games";

export const dynamic = "force-dynamic";
export default async function Leaderboard(){
 const rows=await db.score.findMany({where:{game:{in:games.map(g=>g.slug)}},orderBy:{points:"desc"},take:100,include:{user:{select:{username:true}}}});
 return <main className="container" style={{maxWidth:850,paddingTop:45}}><div style={{color:"#a78bfa",fontSize:12,fontWeight:800}}>COMMUNITY</div><h1 style={{fontSize:36}}>Leaderboard</h1><p className="muted">Top saved scores across MiniPlay games.</p>
 <div className="panel" style={{padding:18,marginTop:22,overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:14}}><thead><tr className="muted"><th style={{padding:12}}>Rank</th><th>Player</th><th>Game</th><th style={{textAlign:"right"}}>Score</th></tr></thead><tbody>{rows.map((r,i)=><tr key={r.id} style={{borderTop:"1px solid #25324a"}}><td style={{padding:12}}>{i+1}</td><td>{r.user.username}</td><td>{games.find(g=>g.slug===r.game)?.title??r.game}</td><td style={{textAlign:"right",fontWeight:800}}>{r.points.toLocaleString()}</td></tr>)}{rows.length===0&&<tr><td colSpan={4} className="muted" style={{padding:20,textAlign:"center"}}>No scores yet. Be the first to play!</td></tr>}</tbody></table></div></main>;
}
