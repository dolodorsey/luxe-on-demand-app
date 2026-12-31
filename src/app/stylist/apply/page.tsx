'use client'
import {useState} from 'react'
import types from '../../provider-types.json'
export default function ProviderInterest(){
 const [chosen,setChosen]=useState<string[]>([])
 const [selected,setSelected]=useState<string[]>([])
 function pick(id:string){setChosen(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);if(chosen.includes(id))setSelected(old=>old.filter(x=>!x.startsWith(id+':')))}
 function toggle(key:string){setSelected(old=>old.includes(key)?old.filter(x=>x!==key):[...old,key])}
 return <main style={{maxWidth:850,margin:'0 auto',padding:24,color:'#241e15',background:'#faf8f2',minHeight:'100vh'}}>
 <a href="/">← PRIVÉ</a><h1>Join the PRIVÉ professional network</h1><p>Choose your professions, then the services you can personally perform.</p>
 <p role="status">Preview only: these selections are not an application or verified credentials. Provider submission will be enabled after the dedicated beauty onboarding is connected and tested.</p>
 <h2>Professions</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:10}}>{types.map(t=><label key={t.id} style={{padding:12,border:'1px solid #c9bca0',borderRadius:8}}><input type="checkbox" checked={chosen.includes(t.id)} onChange={()=>pick(t.id)}/> {t.name}</label>)}</div>
 {types.filter(t=>chosen.includes(t.id)).map(t=><section key={t.id}><h2>{t.name}</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:8}}>{t.services.map(s=>{const key=t.id+':'+s.name;return <label key={key}><input type="checkbox" checked={selected.includes(key)} onChange={()=>toggle(key)}/> {s.name}{!s.serviceId?' (mapping pending)':''}</label>})}</div></section>)}
 <p aria-live="polite">{chosen.length} professions · {selected.length} services selected</p></main>
}
