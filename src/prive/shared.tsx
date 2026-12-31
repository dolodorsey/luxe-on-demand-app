'use client'
import {useCallback,useEffect,useRef,useState,type FormEvent,type ReactNode} from 'react'
import type {Session} from '@supabase/supabase-js'
import {connect,rpc,say,type Connection} from './client'

export const Wordmark=()=><span className="pv-mark">PRIVÉ</span>
export const Err=({children}:{children:ReactNode})=>children?<p className="pv-error" role="alert">{children}</p>:null

export type Portal='client'|'professional'|'concierge'
export type Me={id:string;role:'client'|'stylist'|'admin';first_name:string|null;last_name:string|null;email:string|null}
export function useAccount(){
 const[link,setLink]=useState<Connection|null|undefined>(undefined),[session,setSession]=useState<Session|null>(null),[me,setMe]=useState<Me|null>(null),[ready,setReady]=useState(false),[error,setError]=useState('')
 const load=useCallback(async(db:Connection['db'],s:Session|null)=>{
  if(!s){setMe(null);setReady(true);return}
  const read=()=>db.from('cs_users').select('id,role,first_name,last_name,email').eq('auth_id',s.user.id).maybeSingle()
  let{data,error}=await read()
  // One login can be shared with other Kollective apps. The first PRIVÉ sign-in adds a client profile, and confirms admin access for listed admins.
  if(!error&&(!data||(data.role==='client'&&location.pathname.startsWith('/concierge')))){const join=await db.rpc('cs_join');if(!join.error)({data,error}=await read());else if(!data)error=join.error as any}
  setError(error?error.message:data?'':'This sign-in has no PRIVÉ profile yet.');setMe(data as Me|null);setReady(true)
 },[])
 useEffect(()=>{let live=true,off=()=>{}
  connect().then(async c=>{if(!live)return;setLink(c);if(!c){setReady(true);return}
   const{data}=await c.db.auth.getSession();if(!live)return;setSession(data.session);await load(c.db,data.session)
   const sub=c.db.auth.onAuthStateChange((_e,s)=>{setSession(s);setTimeout(()=>live&&void load(c.db,s),0)});off=()=>sub.data.subscription.unsubscribe()})
  return()=>{live=false;off()}
 },[load])
 return{link,session,me,ready,error,reload:()=>link?load(link.db,session):Promise.resolve()}
}

export function SignIn({link,title,lead,signup=true}:{link:Connection|null|undefined;title:string;lead:string;signup?:boolean}){
 const[mode,setMode]=useState<'in'|'up'|'reset'>('in'),[f,setF]=useState({name:'',email:'',password:''}),[show,setShow]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[note,setNote]=useState('')
 const go=async(e:FormEvent)=>{e.preventDefault();if(!link||busy)return;setBusy(true);setError('');setNote('')
  try{const email=f.email.trim().toLowerCase(),to=`${location.origin}/auth/confirm`
   if(mode==='reset'){const{error}=await link.db.auth.resetPasswordForEmail(email,{redirectTo:to});if(error)throw error;setNote('If that email has an account, a reset link is on its way.')}
   else if(mode==='up'){const{data,error}=await link.db.auth.signUp({email,password:f.password,options:{data:{full_name:f.name.trim(),app:'prive'},emailRedirectTo:to}});if(error)throw error;if(data.user&&data.user.identities?.length===0)throw new Error('This email already has a login. Sign in with it, or reset the password.');if(!data.session){setNote('Check your email to confirm your address, then sign in.');setMode('in')}}
   else{const{error}=await link.db.auth.signInWithPassword({email,password:f.password});if(error)throw error}
  }catch(x){setError(say(x,'Sign in did not work. Try again.'))}finally{setBusy(false)}}
 return <form className="pv-signin" onSubmit={go}><h2>{title}</h2><p>{lead}</p>
  {link===null?<p className="pv-note" role="status">Sign in is not connected on this preview. You can still look through every service.</p>:<>
  {signup&&mode!=='reset'&&<div className="pv-seg"><button type="button" aria-pressed={mode==='in'} onClick={()=>setMode('in')}>Sign in</button><button type="button" aria-pressed={mode==='up'} onClick={()=>setMode('up')}>Create account</button></div>}
  {mode==='up'&&<label>Full name<input required minLength={2} autoComplete="name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>}
  <label>Email<input required type="email" autoComplete="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></label>
  {mode!=='reset'&&<label>Password<span className="pv-pass"><input required minLength={8} type={show?'text':'password'} autoComplete={mode==='up'?'new-password':'current-password'} value={f.password} onChange={e=>setF({...f,password:e.target.value})}/><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></span></label>}
  {note&&<p className="pv-note" role="status">{note}</p>}<Err>{error}</Err>
  <button className="pv-primary" disabled={busy||!link}>{busy?'One moment…':mode==='in'?'Enter PRIVÉ':mode==='up'?'Create my account':'Send reset link'}</button>
  <button type="button" className="pv-link" onClick={()=>{setMode(mode==='reset'?'in':'reset');setError('');setNote('')}}>{mode==='reset'?'Back to sign in':'Forgot password?'}</button></>}
 </form>
}

// One account, one portal. Crossing over means signing out first.
export function Lock({role,link}:{role:Me['role'];link:Connection}){
 const home=role==='stylist'?['/pro','Open my workspace','a professional']:role==='admin'?['/concierge','Open concierge desk','concierge staff']:['/','Open PRIVÉ','a client']
 return <main className="pv pv-lock" data-portal-lock={role}><section><Wordmark/><h1>You are signed in as {home[2]}.</h1><p>This page needs a different account. Sign out first to switch.</p><a className="pv-primary" href={home[0]}>{home[1]}</a><button type="button" className="pv-secondary" onClick={async()=>{await link.db.auth.signOut();location.reload()}}>Sign out</button></section></main>
}
export function Problem({text,link}:{text:string;link:Connection}){return <main className="pv pv-lock"><section><Wordmark/><h1>We could not open your account.</h1><p>{text}</p><button type="button" className="pv-secondary" onClick={async()=>{await link.db.auth.signOut();location.reload()}}>Sign out</button></section></main>}

type Message={id:number;mine:boolean;body:string;created_at:string}
export function Chat({link,visit,other}:{link:Connection;visit:string;other:string}){
 const[list,setList]=useState<Message[]>([]),[text,setText]=useState(''),[error,setError]=useState('');const end=useRef<HTMLDivElement>(null),count=useRef(0)
 const load=useCallback(()=>rpc<Message[]>(link.db,'cs_read_messages',{p_booking_id:visit}).then(m=>{setList(m);if(m.length!==count.current){count.current=m.length;setTimeout(()=>end.current?.scrollTo({top:end.current.scrollHeight}),30)}}).catch(()=>{}),[link,visit])
 useEffect(()=>{void load();const t=setInterval(load,5000);return()=>clearInterval(t)},[load])
 const send=async(e:FormEvent)=>{e.preventDefault();const body=text.trim();if(!body)return;setError('');try{await rpc(link.db,'cs_send_message',{p_booking_id:visit,p_body:body});setText('');await load()}catch(x){setError(say(x,'Message not sent.'))}}
 return <section className="pv-chat" aria-label={`Chat with ${other}`}><h3>Chat with {other}</h3><div ref={end} className="pv-msgs">{list.length===0?<p>No messages yet.</p>:list.map(m=><p key={m.id} className={m.mine?'mine':''}>{m.body}</p>)}</div><form onSubmit={send}><input aria-label="Message" value={text} maxLength={2000} onChange={e=>setText(e.target.value)} placeholder="Write a message"/><button className="pv-primary">Send</button></form><Err>{error}</Err></section>
}
export function Support({link,visit}:{link:Connection;visit:string}){
 const[open,setOpen]=useState(false),[reason,setReason]=useState('Question about my visit'),[text,setText]=useState(''),[done,setDone]=useState(false),[error,setError]=useState('')
 if(done)return <p className="pv-note" role="status">Concierge has your message.</p>
 return open?<form className="pv-form" onSubmit={async e=>{e.preventDefault();setError('');try{await rpc(link.db,'cs_ask_concierge',{p_booking_id:visit,p_reason:reason,p_details:text});setDone(true)}catch(x){setError(say(x,'Not sent.'))}}}><label>What is it about?<select value={reason} onChange={e=>setReason(e.target.value)}>{['Question about my visit','Running late','Price or payment','Something went wrong','Safety'].map(x=><option key={x}>{x}</option>)}</select></label><label>Details<textarea required minLength={5} value={text} onChange={e=>setText(e.target.value)}/></label><Err>{error}</Err><button className="pv-primary">Send to concierge</button></form>
 :<button type="button" className="pv-link" onClick={()=>setOpen(true)}>Ask concierge for help</button>
}
