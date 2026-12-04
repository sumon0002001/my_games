"use client";
import { useEffect, useState } from "react";

export default function Account(){
 const [mode,setMode]=useState<"login"|"register">("register");const [username,setUsername]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 useEffect(()=>{fetch("/api/me").then(r=>r.json()).then(d=>{if(d.user)setMessage(`You are signed in as ${d.user.username}.`)}).catch(()=>{});},[]);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const res=await fetch(`/api/auth/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,email,password})});const data=await res.json();if(!res.ok)throw new Error(data.error||"Request failed");window.location.href="/";}catch(err){setMessage(err instanceof Error?err.message:"Something went wrong");}finally{setBusy(false);}}
 return <main className="container" style={{maxWidth:460,paddingTop:55}}>
  <section className="panel" style={{padding:26}}><h1 style={{fontSize:28,marginTop:0}}>{mode==="register"?"Join MiniPlay":"Welcome back"}</h1><p className="muted" style={{fontSize:13}}>Save your scores and compete on the leaderboard.</p>
  <div style={{display:"flex",gap:8,margin:"20px 0"}}><button className={`btn ${mode==="register"?"":"secondary"}`} onClick={()=>setMode("register")}>Create account</button><button className={`btn ${mode==="login"?"":"secondary"}`} onClick={()=>setMode("login")}>Sign in</button></div>
  <form onSubmit={submit} style={{display:"grid",gap:12}}>
   {mode==="register"&&<input className="field" placeholder="Username (3–20 characters)" value={username} onChange={e=>setUsername(e.target.value)} required minLength={3} maxLength={20}/>}
   <input className="field" type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/>
   <input className="field" type="password" placeholder="Password (at least 8 characters)" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/>
   <button className="btn" disabled={busy}>{busy?"Please wait…":mode==="register"?"Create free account":"Sign in"}</button>
  </form>{message&&<p className="muted" style={{fontSize:13,marginTop:14}}>{message}</p>}
  <p className="muted" style={{fontSize:11,lineHeight:1.6}}>Use a unique password. This starter stores a one-way password hash and uses an HTTP-only session cookie. Add email verification and password reset before a public production launch.</p>
  </section>
 </main>;
}
