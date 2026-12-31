'use client'
import {useEffect,useRef,useState,type FormEvent} from 'react'
import type {EmailOtpType} from '@supabase/supabase-js'
import {connect,say,type Connection} from '@/prive/client'
import {Err,Wordmark} from '@/prive/shared'
export default function ConfirmPage(){
 const[state,setState]=useState<'working'|'done'|'reset'|'failed'>('working'),[error,setError]=useState(''),[password,setPassword]=useState(''),link=useRef<Connection|null>(null),ran=useRef(false)
 useEffect(()=>{if(ran.current)return;ran.current=true
  const url=new URL(location.href),hash=new URLSearchParams(url.hash.slice(1)),token=url.searchParams.get('token_hash'),code=url.searchParams.get('code'),type=(url.searchParams.get('type')||hash.get('type')||'signup') as EmailOtpType
  void(async()=>{const c=await connect();link.current=c;if(!c){setState('failed');setError('Sign in is not connected on this preview.');return}
   try{if(token){const{error}=await c.db.auth.verifyOtp({token_hash:token,type});if(error)throw error}else if(code){const{data}=await c.db.auth.getSession();if(!data.session){const{error}=await c.db.auth.exchangeCodeForSession(code);if(error)throw error}}
    const{data}=await c.db.auth.getSession();if(!data.session)throw new Error('This link expired or was already used. Sign in, or ask for a new one.')
    history.replaceState(null,'','/auth/confirm');if(type==='recovery'){setState('reset');return}setState('done');setTimeout(()=>location.replace('/'),1200)
   }catch(x){setState('failed');setError(say(x,'This link did not work.'))}})()},[])
 const save=async(e:FormEvent)=>{e.preventDefault();setError('');const r=await link.current?.db.auth.updateUser({password});if(r?.error)return setError(r.error.message);setState('done');setTimeout(()=>location.replace('/'),1200)}
 return <main className="pv pv-lock"><section><Wordmark/><h1>{state==='working'?'Confirming…':state==='done'?'You are in.':state==='reset'?'Choose a new password':'We could not confirm that link.'}</h1>{state==='reset'&&<form className="pv-form" onSubmit={save}><label>New password<input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="pv-primary">Save password</button></form>}<Err>{error}</Err>{state==='failed'&&<a className="pv-secondary" href="/">Back to PRIVÉ</a>}</section></main>
}
