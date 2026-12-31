'use client'
import {useEffect,useState} from 'react'
type Prompt=Event&{prompt:()=>Promise<void>}
// Offered once, only on a phone, only in the browser. Dismissing hides it for 30 days.
export default function Install(){
 const[mode,setMode]=useState<''|'ready'|'ios'>(''),[event,setEvent]=useState<Prompt|null>(null)
 useEffect(()=>{
  const nav=navigator as Navigator&{standalone?:boolean};if(matchMedia('(display-mode: standalone)').matches||nav.standalone||(window as any).Capacitor?.isNativePlatform?.()||!/iphone|ipad|android/i.test(nav.userAgent)||location.pathname.startsWith('/concierge'))return
  try{if(Date.now()-Number(localStorage.getItem('prive.install.v1')||0)<30*864e5)return}catch{}
  const ready=(e:Event)=>{e.preventDefault();setEvent(e as Prompt);setMode('ready')};window.addEventListener('beforeinstallprompt',ready)
  if(/iphone|ipad/i.test(nav.userAgent))setMode('ios')
  return()=>window.removeEventListener('beforeinstallprompt',ready)
 },[])
 if(!mode)return null
 const close=()=>{setMode('');try{localStorage.setItem('prive.install.v1',String(Date.now()))}catch{}}
 return <aside className="pv-install" aria-label="Add PRIVÉ to your phone"><p><b>Add PRIVÉ to your Home Screen</b>{mode==='ios'&&<span>Tap Share, then Add to Home Screen.</span>}</p>{mode==='ready'&&<button type="button" className="pv-primary" onClick={async()=>{await event?.prompt();close()}}>Add</button>}<button type="button" className="pv-x" onClick={close} aria-label="Dismiss">×</button></aside>
}
