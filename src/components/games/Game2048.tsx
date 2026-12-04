"use client";
import { useCallback, useEffect, useState } from "react";
import ScoreSubmit from "@/components/ScoreSubmit";

type Board = number[][];
const fresh = (): Board => {
  const b = Array.from({ length: 4 }, () => [0,0,0,0]);
  return addTile(addTile(b));
};
function addTile(board: Board): Board {
  const empty: [number,number][] = [];
  board.forEach((row,r) => row.forEach((v,c) => { if (!v) empty.push([r,c]); }));
  if (!empty.length) return board;
  const [r,c] = empty[Math.floor(Math.random()*empty.length)];
  const copy = board.map(row => [...row]); copy[r][c] = Math.random() < .9 ? 2 : 4; return copy;
}
function slide(board: Board) {
  let gained = 0;
  const next = board.map(row => {
    const values = row.filter(Boolean);
    for (let i=0;i<values.length-1;i++) if (values[i] === values[i+1]) { values[i] *= 2; gained += values[i]; values.splice(i+1,1); }
    return [...values, ...Array(4-values.length).fill(0)];
  });
  return { next, gained };
}
const rotate = (b: Board): Board => b[0].map((_,i) => b.map(row => row[i]).reverse());
export default function Game2048() {
  const [board,setBoard] = useState<Board>(()=>fresh());
  const [score,setScore] = useState(0);
  const [best,setBest] = useState(0);
  const [over,setOver] = useState(false);
  const move = useCallback((direction: string) => {
    if (over) return;
    let oriented = board.map(r=>[...r]);
    if (direction==="up") oriented=rotate(rotate(rotate(oriented)));
    if (direction==="down") oriented=rotate(oriented);
    if (direction==="right") oriented=oriented.map(r=>r.reverse());
    const result=slide(oriented);
    let next=result.next;
    if (direction==="up") next=rotate(next);
    if (direction==="down") next=rotate(rotate(rotate(next)));
    if (direction==="right") next=next.map(r=>r.reverse());
    if (JSON.stringify(next)!==JSON.stringify(board)) {
      next=addTile(next); setBoard(next); setScore(s=>s+result.gained); setBest(b=>Math.max(b,score+result.gained));
      const canMove=next.some(r=>r.includes(0)) || next.some((r,i)=>r.some((v,j)=>v===next[i]?.[j+1] || v===next[i+1]?.[j]));
      setOver(!canMove);
    }
  },[board,over,score]);
  useEffect(()=>{ const key=(e:KeyboardEvent)=>{const map:Record<string,string>={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"}; if(map[e.key]){e.preventDefault();move(map[e.key]);}}; window.addEventListener("keydown",key); return ()=>window.removeEventListener("keydown",key);},[move]);
  const reset=()=>{setBoard(fresh());setScore(0);setOver(false);};
  const colors:Record<number,string>={2:"#263750",4:"#334b68",8:"#6d4cc3",16:"#8055d6",32:"#a14bc2",64:"#c34c8b",128:"#d28a36",256:"#e2a52d",512:"#e7bd42",1024:"#d9c84c",2048:"#67b88c"};
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",gap:10,marginBottom:16}}><div className="panel" style={{padding:12}}>Score <b>{score}</b></div><div className="panel" style={{padding:12}}>Best <b>{best}</b></div><button className="btn secondary" onClick={reset}>New game</button></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,background:"#202d43",padding:9,borderRadius:14,touchAction:"none"}}>
      {board.flatMap((row,r)=>row.map((v,c)=><div key={`${r}-${c}`} className="tile" style={{background:v?colors[v]||"#52627b":"#111a2b",color:v>4?"white":"#dce5f4"}}>{v||""}</div>))}
    </div>
    <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:12,flexWrap:"wrap"}}>{["up","left","down","right"].map(d=><button key={d} className="btn secondary" onClick={()=>move(d)}>{d==="up"?"↑":d==="down"?"↓":d==="left"?"←":"→"}</button>)}</div>
    {over && <p style={{color:"#fca5a5",fontWeight:700}}>No more moves. Start a new game!</p>}
    <p className="muted" style={{fontSize:12}}>Use your keyboard arrow keys or the buttons. Combine equal tiles to reach 2048.</p>
    <ScoreSubmit game="2048" score={score}/>
  </div>;
}
