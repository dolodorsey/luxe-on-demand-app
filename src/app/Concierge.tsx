'use client'
import {useState,useEffect} from 'react'
import providerTypes from './provider-types.json'
export type Service={id:string,name:string,category:string,mobile:boolean,studio:boolean,regulated:boolean;pending?:boolean}
export default function Concierge({rows:preview}:{rows:Service[]}){
 const [rawRows,setRows]=useState(preview)
 const rows:Service[]=providerTypes.flatMap(type=>type.services.map(service=>{const live=service.serviceId?rawRows.find(row=>row.id===service.serviceId):undefined;return live?{...live,category:type.name}:{id:'pending:'+type.id+':'+service.name,name:service.name,category:type.name,mobile:false,studio:false,regulated:true,pending:true}}))
 const [source,setSource]=useState('Saved catalog')
 useEffect(()=>{
  const ctrl=new AbortController()
  fetch('/api/prive-catalog',{signal:ctrl.signal}).then(r=>r.ok?r.json():null).then(data=>{
   if(!ctrl.signal.aborted&&Array.isArray(data)){
    setRows(data);setSource('Live catalog')
   }
  }).catch(()=>{})
  return ()=>ctrl.abort()
 },[])
 const [query,search]=useState(''),[group,filter]=useState('All'),[id,choose]=useState('')
 const [mode,location]=useState(''),[when,time]=useState(''),[later,schedule]=useState(false)
 const [review,show]=useState(false),[saved,save]=useState<string[]>([])
 useEffect(()=>{try{const a=JSON.parse(localStorage.getItem('prive.saved.v1')||'[]');if(Array.isArray(a))save(a.filter(x=>typeof x==='string'))}catch{}},[])
 function bookmark(){
  const a=saved.includes(id)?saved.filter(v=>v!==id):[...saved,id]
  save(a);try{localStorage.setItem('prive.saved.v1',JSON.stringify(a))}catch{}
 }
 const current=rows.find(r=>r.id===id)
 const groups=['All','Saved',...providerTypes.map(type=>type.name)]
 const matches=rows.filter(r=>(group==='All'||r.category===group||(group==='Saved'&&saved.includes(r.id)))&&(r.category+' '+r.name).toLowerCase().includes(query.trim().toLowerCase()))
 return <main id="prive">
 <style>{`
 #prive{font:16px/1.5 system-ui;background:#faf8f2;color:#201e19;min-height:100dvh;overflow-wrap:anywhere}
 #prive *{box-sizing:border-box}
 #prive header{background:radial-gradient(ellipse at top right,#50432d,transparent 58%),#171713;color:#faf8f2;padding:calc(32px + env(safe-area-inset-top)) 6% 36px}
 #prive section{max-width:980px;margin:auto;padding:22px 6% 70px}
 #prive h1,#prive h2{font:normal clamp(32px,6vw,52px)/1.1 Georgia;margin:22px 0;color:inherit}
 #prive strong{letter-spacing:.24em;color:#e6c889;font:26px Georgia}
 #prive small{display:block;font:600 12px/1.6 system-ui;letter-spacing:.06em;color:#746341}
 #prive input,#prive select,#prive button{font:inherit;color:inherit;background:white;border:1px solid #d8d1c1;border-radius:12px;padding:14px;min-height:48px;max-width:100%;margin:5px 0}
 #prive button{cursor:pointer;text-align:left}
 #prive button:disabled{cursor:default;background:#e7e2d7;color:#504a40}
 #prive button[aria-pressed=true],#prive .next{background:#201e19;color:white}
 #prive .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:8px}
 #prive input,#prive select{width:100%}
 #prive button:hover{border-color:#90713a}
 `}</style>
 <header><strong>PRIVÉ</strong><h1>Your personal beauty concierge.</h1>At your location or in studio <div><a style={{color:'#e6c889'}} href="/stylist/apply">Explore provider professions</a></div></header>
 <section>
 {!rows.length?<p role="alert">The service directory is temporarily unavailable. Please try again later.</p>:!current?
 <>
 <div className="grid"><input type="search" aria-label="Search services" placeholder="Search services" value={query} onChange={e=>search(e.target.value)}/>
 <select aria-label="Provider type" value={group} onChange={e=>filter(e.target.value)}>{groups.map(g=><option key={g}>{g}</option>)}</select></div>
 <p aria-live="polite">{matches.length} results · {source} · Preview only</p>
 {!matches.length&&<p>No services here yet. Try another category.</p>}
 <div className="grid">{matches.map(r=><button key={r.id} data-service={r.id} onClick={()=>{choose(r.id);location(r.mobile?'mobile':r.studio?'studio':'');schedule(false);time('');show(false);window.scrollTo(0,0)}}>
 <small>{r.category}</small>{r.name}<br/>{r.pending?'Coming soon — service mapping pending':[r.mobile?'Mobile':'',r.studio?'Studio':''].filter(Boolean).join(' · ')}</button>)}</div>
 </>:<>
 <button onClick={()=>review?show(false):choose('')}>← {review?'Edit visit':'Services'}</button>
 <h2>{current.name}</h2><small>{current.category}</small>
 <button aria-pressed={saved.includes(id)} onClick={bookmark}>{saved.includes(id)?'Saved on this device':'Save on this device'}</button>
 {current.regulated&&<p>Credential review required before booking.</p>}
 {current.pending&&<p role="status">This service is in our approved recruitment scope, but is not yet bookable. No professional has been assigned.</p>}
 {current.pending?null:review?<><h3>Visit summary</h3><p>{mode==='mobile'?'At your location':'In studio'} · {later?new Date(when).toLocaleString():'As soon as available'}</p>
 <p role="status">Booking is closed. No professional has been assigned and no payment has been taken.</p></>:<>
 <h3>Where</h3><div className="grid">
 {current.mobile&&<button aria-pressed={mode==='mobile'} onClick={()=>location('mobile')}>At my location</button>}
 {current.studio&&<button aria-pressed={mode==='studio'} onClick={()=>location('studio')}>In studio</button>}</div>
 <h3>When</h3><div className="grid"><button aria-pressed={!later} onClick={()=>schedule(false)}>As soon as available</button>
 <button aria-pressed={later} onClick={()=>schedule(true)}>Schedule for later</button></div>
 {later&&<label>Local appointment time<input type="datetime-local" value={when} onChange={e=>time(e.target.value)}/></label>}
 <button className="next" disabled={!mode||(later&&!(Date.parse(when)>Date.now()))} onClick={()=>show(true)}>Review visit</button></>}
 </>}
 </section></main>
}
