"use client";
import { useEffect, useState } from "react";
import ScoreSubmit from "@/components/ScoreSubmit";

const TEXTS=["Small steps every day can lead to big achievements.","Practice makes progress, and patience builds confidence.","A curious mind learns something new from every challenge."];
export default function TypingTest(){
 const [index,setIndex]=useState(0);const [value,setValue]=useState("");const [started,setStarted]=useState<number|null>(null);const [seconds,setSeconds]=useState(0);const [finished,setFinished]=useState(false);
 const target=TEXTS[index];useEffect(()=>{if(!started||finished)return;const t=setInterval(()=>setSeconds(Math.floor((Date.now()-started)/1000)),250);return()=>clearInterval(t);},[started,finished]);
 const correct=value.split("").filter((c,i)=>c===target[i]).length;const accuracy=value.length?Math.round(correct/value.length*100):100;const wpm=seconds?Math.round((correct/5)/(seconds/60)):0;
 function change(v:string){if(!started)setStarted(Date.now());setValue(v);if(v===target)setFinished(true);}
 function reset(next=(index+1)%TEXTS.length){setIndex(next);setValue("");setStarted(null);setSeconds(0);setFinished(false);}
 return <div>
  <div className="panel" style={{padding:18,fontSize:18,lineHeight:1.9,letterSpacing:".2px"}}>{target.split("").map((c,i)=><span key={i} style={{color:i<value.length?(value[i]===c?"#6ee7b7":"#fca5a5"):"#9aa5bd"}}>{c}</span>)}</div>
  <textarea className="field" style={{marginTop:12,minHeight:110,resize:"vertical"}} value={value} onChange={e=>change(e.target.value.slice(0,target.length))} disabled={finished} placeholder="Start typing the text above…" />
  <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:12}}><div className="panel" style={{padding:12}}>Time <b>{seconds}s</b></div><div className="panel" style={{padding:12}}>Speed <b>{wpm} WPM</b></div><div className="panel" style={{padding:12}}>Accuracy <b>{accuracy}%</b></div></div>
  {finished?<><p style={{color:"#6ee7b7",fontWeight:700}}>Challenge complete!</p><ScoreSubmit game="typing-speed" score={wpm}/></>:null}
  <button className="btn secondary" style={{marginTop:14}} onClick={()=>reset()}>New text</button>
  <p className="muted" style={{fontSize:12}}>Your score is words per minute. The timer starts with your first keystroke.</p>
 </div>;
}
