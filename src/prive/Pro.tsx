'use client'
import {startingRows} from './starting'
import {useCallback,useEffect,useMemo,useRef,useState,type FormEvent} from 'react'
import {STATUS,findMe,rpc,say,usd,when,type Connection,type Service,type Visit} from './client'
import {Chat,Err,Lock,Problem,SignIn,Support,Wordmark,useAccount} from './shared'
import VisitMap from './VisitMap'

type Pro={role:string;name:string|null;step:string|null;on_duty:boolean|null;mode:string|null;rating:number|null;visits:number|null;ready:boolean|null;checks:Record<string,boolean|null>;services:{id:string;name:string;status:string}[];earnings:{paid:number;pending:number};visits_list:{id:string;status:string;service:string;scheduled_at:string|null;price:number|null;mode:string}[]}
type Offer={offer_id:string;booking_id:string;service_name:string;category_name:string;service_mode:string;area:string;price:number|null;needs_quote:boolean;group_size:number;distance_miles:number;eta_minutes:number|null;scheduled_at:string|null;seconds_left:number}
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const STEP_TEXT:Record<string,string>={applied:'We have your application',in_review:'Your application is in review',rejected:'Your application was not approved'}

function Apply({link,rows,done}:{link:Connection;rows:Service[];done:()=>void}){
 const[f,setF]=useState({name:'',phone:'',bio:'',mode:'mobile',studio:'',address:'',years:'',license:'Cosmetology',state:'GA',portfolio:'',agree:false}),[picked,setPicked]=useState<string[]>([]),[open,setOpen]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const groups=useMemo(()=>[...new Set(rows.map(r=>r.category))].map(c=>[c,rows.filter(r=>r.category===c)] as const),[rows])
 const send=async(e:FormEvent)=>{e.preventDefault();if(busy)return;setBusy(true);setError('')
  try{const links=f.portfolio.split(/[\s,]+/).filter(Boolean);await rpc(link.db,'cs_apply_professional',{p_display_name:f.name,p_phone:f.phone,p_bio:f.bio||null,p_mode:f.mode,p_studio_name:f.studio||null,p_studio_address:f.address||null,p_years:Number(f.years)||0,p_license_type:f.license||null,p_license_state:f.state||null,p_portfolio:links.length?links:null,p_service_ids:picked,p_agree:f.agree});done()}
  catch(x){setError(say(x,'Your application was not sent.'))}finally{setBusy(false)}}
 return <section className="pv-narrow"><h1>Join PRIVÉ as a professional</h1><p className="pv-lead">Tell us what you do. Concierge checks your license or certification, identity, background and insurance before you take a visit.</p>
 <form className="pv-form" onSubmit={send}>
  <label>Name clients will see<input required minLength={2} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
  <label>Phone<input required type="tel" autoComplete="tel" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></label>
  <label>How you work<select value={f.mode} onChange={e=>setF({...f,mode:e.target.value})}><option value="mobile">I travel to clients</option><option value="in_studio">Clients come to me</option><option value="both">Both</option></select></label>
  {f.mode!=='mobile'&&<><label>Studio name<input value={f.studio} onChange={e=>setF({...f,studio:e.target.value})}/></label><label>Studio address<input required value={f.address} onChange={e=>setF({...f,address:e.target.value})}/></label></>}
  <div className="pv-row"><label>License or certification<select value={f.license} onChange={e=>setF({...f,license:e.target.value})}>{['Cosmetology','Barber','Esthetics','Nail technology','Massage therapy','Personal training','Spray tan','Makeup','Lash or brow'].map(x=><option key={x}>{x}</option>)}</select></label><label>Issued in<input required maxLength={2} value={f.state} onChange={e=>setF({...f,state:e.target.value.toUpperCase()})}/></label><label>Years working<input required inputMode="numeric" value={f.years} onChange={e=>setF({...f,years:e.target.value.replace(/\D/g,'')})}/></label></div>
  <label>Portfolio links<textarea value={f.portfolio} placeholder="https://" onChange={e=>setF({...f,portfolio:e.target.value})}/></label>
  <label>About you<textarea value={f.bio} maxLength={600} onChange={e=>setF({...f,bio:e.target.value})}/></label>
  <fieldset><legend>What do you do? {picked.length} {picked.length===1?'service':'services'} chosen</legend>{groups.map(([c,list])=><div key={c} className="pv-fold"><button type="button" aria-expanded={open===c} onClick={()=>setOpen(open===c?'':c)}>{c}<span>{list.filter(s=>picked.includes(s.id)).length||''}</span></button>{open===c&&<div className="pv-chips"><button type="button" className="pv-all" onClick={()=>setPicked(p=>list.every(s=>p.includes(s.id))?p.filter(x=>!list.some(s=>s.id===x)):[...new Set([...p,...list.map(s=>s.id)])])}>{list.every(s=>picked.includes(s.id))?'Clear all':'Choose all'}</button>{list.map(s=><button type="button" key={s.id} aria-pressed={picked.includes(s.id)} onClick={()=>setPicked(p=>p.includes(s.id)?p.filter(x=>x!==s.id):[...p,s.id])}>{s.name}</button>)}</div>}</div>)}</fieldset>
  <label className="pv-check"><input type="checkbox" checked={f.agree} onChange={e=>setF({...f,agree:e.target.checked})}/><span>I agree to a background check, and I hold every license or certification my services require.</span></label>
  <Err>{error}</Err><button className="pv-primary" disabled={busy}>{busy?'Sending…':'Send my application'}</button>
 </form></section>
}

function Job({link,id,onClose,onChange}:{link:Connection;id:string;onClose:()=>void;onChange:()=>void}){
 const[v,setV]=useState<Visit|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[proof,setProof]=useState(''),[quote,setQuote]=useState(''),[note,setNote]=useState(''),[release,setRelease]=useState(false)
 const load=useCallback(()=>rpc<Visit>(link.db,'cs_visit_live',{p_booking_id:id}).then(setV).catch(x=>setError(say(x,'This visit is not available.'))),[link,id])
 useEffect(()=>{void load();const t=setInterval(load,6000);return()=>clearInterval(t)},[load])
 const act=async(f:()=>Promise<unknown>)=>{setBusy(true);setError('');try{await f();await load();onChange()}catch(x){setError(say(x,'That did not work.'))}finally{setBusy(false)}}
 if(!v)return <div className="pv-visit" role="dialog" aria-label="Visit"><section><button type="button" className="pv-x" onClick={onClose} aria-label="Close">×</button><Err>{error}</Err></section></div>
 const needsQuote=v.status==='accepted'&&['needs_quote','quoted'].includes(v.quote_status),paid=['authorized','captured','released'].includes(v.payment||'')
 const next=({accepted:v.mode==='mobile'?['en_route','I am on my way']:['arrived','Client checked in'],en_route:['arrived','I arrived'],arrived:['in_progress','Start the visit'],in_progress:['completed','Finish the visit']} as Record<string,string[]>)[v.status]
 return <div className="pv-visit" role="dialog" aria-modal="true" aria-label={`${v.service} visit`}><div className="pv-visit-map">{v.lat!=null&&v.lng!=null?<VisitMap center={[Number(v.lat),Number(v.lng)]} zoom={14} pins={[{lat:Number(v.lat),lng:Number(v.lng),kind:'you',label:'Client'}]} label="Client location"/>:null}</div><section>
  <header><div><small>{v.service}</small><h2>{STATUS[v.status]}</h2></div><button type="button" className="pv-x" onClick={onClose} aria-label="Close">×</button></header>
  <dl className="pv-review"><div><dt>Client</dt><dd>{v.client}</dd></div><div><dt>When</dt><dd>{when(v.scheduled_at)}</dd></div>{v.address&&<div><dt>Where</dt><dd>{v.address}</dd></div>}{v.group_size>1&&<div><dt>People</dt><dd>{v.group_size}</dd></div>}<div><dt>Price</dt><dd>{v.quote_status==='needs_quote'?'Send a quote':usd(v.price)}</dd></div><div><dt>Allergies</dt><dd>{v.allergies||'None listed'}</dd></div></dl>
  {v.notes&&<p className="pv-note pv-pre">{v.notes}</p>}
  {v.address&&<a className="pv-secondary" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}`}>Open directions</a>}
  {needsQuote&&<form className="pv-ask" onSubmit={e=>{e.preventDefault();void act(()=>rpc(link.db,'cs_send_quote',{p_booking_id:id,p_amount:Number(quote),p_note:note||null}))}}>{v.quote_status==='quoted'&&<p>Quote sent: <b>{usd(v.price)}</b>. Waiting for the client.</p>}<label>Your quote<input required inputMode="decimal" value={quote} onChange={e=>setQuote(e.target.value.replace(/[^0-9.]/g,''))}/></label><label>What it covers<input value={note} onChange={e=>setNote(e.target.value)}/></label><button className="pv-primary" disabled={busy||!(Number(quote)>0)}>{v.quote_status==='quoted'?'Send a new quote':'Send quote'}</button></form>}
  {v.status==='accepted'&&!needsQuote&&!paid&&<p className="pv-search" role="status"><i/>Waiting for the client to authorize payment. Do not travel yet.</p>}
  {v.status==='in_progress'&&<label>What did you complete?<textarea value={proof} onChange={e=>setProof(e.target.value)} placeholder="Services done, products used"/></label>}
  <Err>{error}</Err>
  {next&&!needsQuote&&<button type="button" className="pv-primary" disabled={busy||(v.status==='accepted'&&!paid)||(v.status==='in_progress'&&proof.trim().length<5)} onClick={()=>act(async()=>{if(next[0]==='completed')await rpc(link.db,'cs_submit_proof',{p_booking_id:id,p_notes:proof});await rpc(link.db,'cs_advance_visit',{p_booking_id:id,p_status:next[0]})})}>{next[1]}</button>}
  {['accepted','en_route','arrived','in_progress'].includes(v.status)&&<Chat link={link} visit={id} other={v.client||'client'}/>}
  <Support link={link} visit={id}/>
  {['accepted','en_route'].includes(v.status)&&(release?<div className="pv-ask"><p>Give this visit back? We ask the next professional.</p><div className="pv-row"><button type="button" className="pv-secondary" onClick={()=>setRelease(false)}>Keep it</button><button type="button" className="pv-danger" disabled={busy} onClick={async()=>{await act(()=>rpc(link.db,'cs_release_visit',{p_booking_id:id,p_reason:'Released by professional'}));onClose()}}>Give it back</button></div></div>:<button type="button" className="pv-link" onClick={()=>setRelease(true)}>I cannot make this visit</button>)}
 </section></div>
}

function Hours({link}:{link:Connection}){
 const[h,setH]=useState(DAYS.map((_,i)=>({on:i>0&&i<6,from:'09:00',to:'18:00'}))),[msg,setMsg]=useState(''),[error,setError]=useState('')
 return <section className="pv-narrow"><h1>Hours</h1><p className="pv-fine">Scheduled visits are offered only inside these hours. Requests for right now depend on being online.</p><form className="pv-form" onSubmit={async e=>{e.preventDefault();setMsg('');setError('');try{const n=await rpc<number>(link.db,'cs_set_hours',{p_hours:h.map((d,i)=>({day:i,...d})).filter(d=>d.on).map(d=>({day:d.day,from:d.from,to:d.to}))});setMsg(`Saved. You work ${n} day${n===1?'':'s'} a week.`)}catch(x){setError(say(x,'Hours were not saved.'))}}}>{DAYS.map((d,i)=><div key={d} className="pv-day"><label className="pv-check"><input type="checkbox" checked={h[i].on} onChange={e=>setH(h.map((x,k)=>k===i?{...x,on:e.target.checked}:x))}/><span>{d}</span></label>{h[i].on&&<><input type="time" aria-label={`${d} from`} value={h[i].from} onChange={e=>setH(h.map((x,k)=>k===i?{...x,from:e.target.value}:x))}/><input type="time" aria-label={`${d} to`} value={h[i].to} onChange={e=>setH(h.map((x,k)=>k===i?{...x,to:e.target.value}:x))}/></>}</div>)}<Err>{error}</Err>{msg&&<p className="pv-note" role="status">{msg}</p>}<button className="pv-primary">Save hours</button></form></section>
}

export default function ProApp({saved}:{saved:Service[]}){
 const a=useAccount(),{link,me,session,ready}=a
 const rows=useMemo(()=>startingRows(saved),[saved]);const[pro,setPro]=useState<Pro|null>(null),[offers,setOffers]=useState<Offer[]>([]),[got,setGot]=useState(0),[now,setNow]=useState(()=>Date.now()),[tab,setTab]=useState<'today'|'visits'|'hours'|'account'>('today'),[job,setJob]=useState(''),[busy,setBusy]=useState(''),[error,setError]=useState('')
 const watch=useRef<number|null>(null),sent=useRef(0)
 const load=useCallback(async()=>{if(!link||!me||me.role==='admin')return;try{const p=await rpc<Pro>(link.db,'cs_my_professional');setPro(p);if(p.role==='stylist'){setOffers(await rpc<Offer[]>(link.db,'cs_my_offers'));setGot(Date.now())}}catch(x){setError(say(x,'Your workspace could not refresh.'))}},[link,me])
 useEffect(()=>{void load();const t=setInterval(load,6000),c=setInterval(()=>setNow(Date.now()),1000);return()=>{clearInterval(t);clearInterval(c)}},[load])
 useEffect(()=>()=>{if(watch.current!=null)navigator.geolocation.clearWatch(watch.current)},[])
 useEffect(()=>{ // keep the shared position fresh only while online
  if(!link||!pro?.on_duty||watch.current!=null||!navigator.geolocation)return
  watch.current=navigator.geolocation.watchPosition(p=>{if(Date.now()-sent.current<15000)return;sent.current=Date.now();void link.db.rpc('cs_set_on_duty',{p_on_duty:true,p_lat:p.coords.latitude,p_lng:p.coords.longitude})},()=>{},{enableHighAccuracy:true,maximumAge:10000})
 },[link,pro?.on_duty])
 const act=async(k:string,f:()=>Promise<unknown>)=>{setBusy(k);setError('');try{await f();await load()}catch(x){setError(say(x,'That did not work.'))}finally{setBusy('')}}
 const online=()=>act('online',async()=>{if(pro?.on_duty){if(watch.current!=null){navigator.geolocation.clearWatch(watch.current);watch.current=null}return rpc(link!.db,'cs_set_on_duty',{p_on_duty:false})}const p=await findMe();sent.current=Date.now();return rpc(link!.db,'cs_set_on_duty',{p_on_duty:true,p_lat:p.lat,p_lng:p.lng})})
 if(ready&&link&&me?.role==='admin')return <Lock role="admin" link={link}/>
 if(ready&&link&&session&&!me)return <Problem text={a.error} link={link}/>
 const top=<header className="pv-top"><a href="/" aria-label="PRIVÉ home"><Wordmark/></a>{pro?.role==='stylist'?<nav aria-label="Main">{([['today','Today'],['visits','Visits'],['hours','Hours'],['account','Account']] as const).map(([id,l])=><button type="button" key={id} aria-current={tab===id?'page':undefined} onClick={()=>setTab(id)}>{l}</button>)}</nav>:<span className="pv-tag">For professionals</span>}</header>
 if(!me||!link)return <div className="pv">{top}<main><section className="pv-narrow">{ready?<SignIn link={link} title="Professional sign in" lead="New here? Create an account, then send your application."/>:<p>Opening…</p>}<p className="pv-fine">Looking to book? <a href="/">Go to PRIVÉ</a>.</p></section></main></div>
 if(!pro)return <div className="pv">{top}<main><section className="pv-narrow"><p>Opening your workspace…</p><Err>{error}</Err></section></main></div>
 const out=async()=>{if(pro.on_duty)await link.db.rpc('cs_set_on_duty',{p_on_duty:false});await link.db.auth.signOut();location.href='/pro'}
 if(pro.role!=='stylist')return <div className="pv">{top}<main>{pro.step&&pro.step!=='rejected'?<section className="pv-narrow pv-empty"><h1>{STEP_TEXT[pro.step]||'We have your application'}</h1><p>Concierge checks your license or certification, identity, background and insurance. Your workspace opens here once you are approved.</p><button type="button" className="pv-link" onClick={out}>Sign out</button></section>:<><Apply link={link} rows={rows} done={load}/><section className="pv-narrow"><button type="button" className="pv-link" onClick={out}>Sign out</button></section></>}</main></div>
 const active=pro.visits_list.filter(v=>['accepted','en_route','arrived','in_progress'].includes(v.status)),past=pro.visits_list.filter(v=>['completed','canceled'].includes(v.status)),checks=Object.entries(pro.checks)
 const list=(rows:Pro['visits_list'])=><div className="pv-list">{rows.map(v=><button type="button" key={v.id} onClick={()=>setJob(v.id)}><span><b>{v.service}</b><small>{STATUS[v.status]} · {when(v.scheduled_at)}</small></span><strong>{v.price==null?'Quote':usd(v.price)}</strong></button>)}</div>
 return <div className="pv">{top}<main>
  <Err>{error}</Err>
  {tab==='today'&&<><section className="pv-duty"><div><h1>{pro.on_duty?'You are online.':`Hello, ${(pro.name||'').split(' ')[0]}.`}</h1><p>{pro.on_duty?'New requests show here first.':pro.ready?'Go online to get requests near you.':'Finish your checks to go online.'}</p></div><button type="button" className={pro.on_duty?'pv-secondary':'pv-primary'} disabled={busy==='online'||(!pro.ready&&!pro.on_duty)} onClick={online}>{busy==='online'?'One moment…':pro.on_duty?'Go offline':'Go online'}</button></section>
   {offers.map(o=>{const left=Math.max(0,o.seconds_left-Math.max(0,Math.floor((now-got)/1000)));return <section key={o.offer_id} className="pv-offer" aria-label="New request"><header><div><small>{o.category_name}</small><h2>{o.service_name}</h2></div><b role="timer">{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</b></header><dl className="pv-review"><div><dt>Client pays</dt><dd>{o.needs_quote?'You send the quote':usd(o.price)}</dd></div><div><dt>When</dt><dd>{when(o.scheduled_at)}</dd></div><div><dt>Where</dt><dd>{o.service_mode==='mobile'?`${o.area}, ${o.distance_miles} miles away`:'Your studio'}</dd></div>{o.group_size>1&&<div><dt>People</dt><dd>{o.group_size}</dd></div>}</dl><div className="pv-row"><button type="button" className="pv-secondary" disabled={!!busy} onClick={()=>act(o.offer_id,()=>rpc(link.db,'cs_decline_offer',{p_offer_id:o.offer_id}))}>Pass</button><button type="button" className="pv-primary" disabled={!!busy||left===0} onClick={()=>act(o.offer_id,async()=>{await rpc(link.db,'cs_accept_offer',{p_offer_id:o.offer_id});setJob(o.booking_id)})}>Accept visit</button></div></section>})}
   {offers.length===0&&pro.on_duty&&<p className="pv-search" role="status"><i/>Waiting for requests near you.</p>}
   {active.length>0&&<section><h2>Your visits</h2>{list(active)}</section>}
   {!pro.ready&&<section><h2>Before you can work</h2><ul className="pv-checks">{checks.map(([k,ok])=><li key={k} className={ok?'done':''}>{ok?'✓':'○'} {k}</li>)}</ul></section>}</>}
  {tab==='visits'&&<section><h1>Visits</h1>{active.length>0&&<><h2>Active</h2>{list(active)}</>}{past.length>0&&<><h2>Past</h2>{list(past)}</>}{!pro.visits_list.length&&<p className="pv-empty">Accepted visits show here.</p>}</section>}
  {tab==='hours'&&<Hours link={link}/>}
  {tab==='account'&&<section className="pv-narrow"><h1>{pro.name}</h1><div className="pv-stats"><div><b>{pro.rating?Number(pro.rating).toFixed(1):'New'}</b><span>Rating</span></div><div><b>{pro.visits||0}</b><span>Visits</span></div><div><b>{usd(pro.earnings.pending)}</b><span>On the way</span></div><div><b>{usd(pro.earnings.paid)}</b><span>Paid</span></div></div><h2>Checks</h2><ul className="pv-checks">{checks.map(([k,ok])=><li key={k} className={ok?'done':''}>{ok?'✓':'○'} {k}</li>)}</ul><h2>Services</h2><ul className="pv-checks">{pro.services.map(s=><li key={s.id} className={s.status==='approved'?'done':''}>{s.status==='approved'?'✓':'○'} {s.name}{s.status==='pending'?', waiting for approval':''}</li>)}</ul><button type="button" className="pv-link" onClick={out}>Sign out</button></section>}
 </main>{job&&<Job key={job} link={link} id={job} onClose={()=>{setJob('');void load()}} onChange={load}/>}</div>
}
