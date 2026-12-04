"use client";
import { useState } from "react";
import ScoreSubmit from "@/components/ScoreSubmit";

const WORDS = ["PLANT","BRAIN","LIGHT","SMILE","TRAIN","WORLD","CHAIR","MUSIC","GRAPE","STONE","NIGHT","CLOUD","WATER","DREAM","HEART"];
const ANSWER = WORDS[(Math.floor(Date.now()/86400000)) % WORDS.length];
export default function WordGuess() {
  const [guess,setGuess]=useState(""); const [rows,setRows]=useState<string[]>([]); const [done,setDone]=useState(false);
  const [message,setMessage]=useState("Enter a five-letter word.");
  function submit(e:React.FormEvent){e.preventDefault();const word=guess.toUpperCase().trim();if(word.length!==5||!/^[A-Z]+$/.test(word)){setMessage("Please enter exactly five letters.");return;} if(done||rows.length>=6)return; const next=[...rows,word];setRows(next);setGuess("");if(word===ANSWER){setDone(true);setMessage("Excellent! You found today's word.");}else if(next.length===6){setDone(true);setMessage(`The word was ${ANSWER}. Try again tomorrow.`);}else setMessage("Not quite. Try another word.");}
  const score=done&&rows[rows.length-1]===ANSWER?Math.max(100,700-(rows.length-1)*100):0;
  return <div>
    <div style={{display:"grid",gap:8,justifyContent:"center",margin:"0 auto 18px"}}>
      {Array.from({length:6},(_,r)=><div key={r} style={{display:"flex",gap:7}}>{Array.from({length:5},(_,c)=>{const val=rows[r]?.[c]??(r===rows.length?guess.toUpperCase()[c]:"");const good=rows[r]?.[c]===ANSWER[c];const present=rows[r]?.includes(ANSWER[c]);return <div key={c} className="word-cell" style={{background:rows[r]?(good?"#16865d":present?"#a87924":"#344158"):"transparent",borderColor:rows[r]?"transparent":"#39465d"}}>{val||""}</div>;})}</div>)}
    </div>
    <form onSubmit={submit} style={{display:"flex",gap:8,maxWidth:360,margin:"auto"}}><input className="field" value={guess} maxLength={5} onChange={e=>setGuess(e.target.value.replace(/[^a-z]/gi,"").toUpperCase())} disabled={done} placeholder="TYPE WORD" /><button className="btn" disabled={done}>Guess</button></form>
    <p className="muted" style={{textAlign:"center",fontSize:13}}>{message}</p>
    {done&&<ScoreSubmit game="word-guess" score={score}/>}
    <p className="muted" style={{fontSize:12}}>Green = correct position. Gold = letter is in the word. Gray = not in the word. This demo uses a built-in word list.</p>
    {done&&<button className="btn secondary" onClick={()=>{setRows([]);setGuess("");setDone(false);setMessage("New practice round. The daily answer remains the same.");}}>Practice again</button>}
  </div>;
}
