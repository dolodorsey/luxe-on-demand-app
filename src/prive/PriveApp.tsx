'use client'
import {useCallback,useEffect,useMemo,useRef,useState} from 'react'
import {STATUS,connect,findMe,forMinors,openServices,priceText,rpc,say,unitPrice,usd,when,type Connection,type Service,type Territory,type Visit} from './client'
import {notesFrom,questionsFor} from './questions'
import {Chat,Err,Lock,Problem,SignIn,Support,Wordmark,useAccount} from './shared'
import VisitMap from './VisitMap'

const CATEGORY_ORDER=['Hair','Makeup','Nails','Lashes','Brows','Skincare','Men\'s Grooming','Waxing','Spray Tan & Body','Bridal & Events','Kids & Teens','Beauty Concierge','Aesthetics Consults']
const QUICK=['hair_silk_press','mg_haircut','nl_gel_mani','mk_soft_glam','hair_knotless','ls_classic','bw_cleanup','sk_express']
const LIVE=['requested','matched','accepted','en_route','arrived','in_progress']
const STEPS=[['requested','Finding'],['accepted','Confirmed'],['en_route','On the way'],['arrived','Arrived'],['in_progress','Started'],['completed','Complete']]
const ATLANTA:Territory={city:'Atlanta',state_code:'GA',center_lat:33.749,center_lng:-84.388}
type Row={id:string;subcategory_id:string;status:string;scheduled_at:string|null;created_at:string;estimated_price:number|null;service_mode:string}

function VisitSheet({service,link,signedIn,open,onClose,onBooked,onSignIn}:{service:Service;link:Connection|null;signedIn:boolean;open:boolean;onClose:()=>void;onBooked:(id:string)=>void;onSignIn:()=>void}){
 const[step,setStep]=useState(0),[answers,setAnswers]=useState<Record<string,string>>({}),[mode,setMode]=useState<'mobile'|'in_studio'>(service.mobile?'mobile':'in_studio'),[later,setLater]=useState(false),[time,setTime]=useState('')
 const[street,setStreet]=useState(''),[pin,setPin]=useState<{lat:number;lng:number}|null>(null),[group,setGroup]=useState(1),[allergies,setAllergies]=useState(''),[guardian,setGuardian]=useState(''),[consent,setConsent]=useState(false),[extra,setExtra]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const[areas,setAreas]=useState<Territory[]>([ATLANTA]),[area,setArea]=useState(ATLANTA)
 const key=useRef(''),body=useRef<HTMLDivElement>(null);if(!key.current&&typeof crypto!=='undefined')key.current=crypto.randomUUID()
 useEffect(()=>{if(link)rpc<Territory[]>(link.db,'cs_open_territories').then(t=>{if(t?.length){setAreas(t);setArea(t[0])}}).catch(()=>{})},[link])
 const unit=unitPrice(service,mode),total=unit==null?null:unit*group,quoted=unit==null||group>1,minor=forMinors(service)
 const to=(n:number)=>{setError('');setStep(n);body.current?.scrollTo({top:0})}
 const next=()=>{
  if(step===0){const miss=questionsFor(service).find(q=>q.options&&!answers[q.id]);if(miss)return setError(`Answer: ${miss.label}`);if(minor&&guardian.trim().length<3)return setError('Name the parent or guardian who will be there.');if(service.regulated&&!consent)return setError('Agree to the consultation first.');return to(1)}
  if(mode==='mobile'&&!/\d+.*[A-Za-z]/.test(street))return setError('Enter the street number and street name.')
  if(!pin)return setError(mode==='mobile'?'Set your location on the map.':'Tap the map near you so we can find the closest studio.')
  if(group>1&&!later)return setError('Group visits are scheduled. Choose a date and time.')
  if(later&&!time)return setError('Choose a date and time.')
  to(2)
 }
 const submit=async()=>{if(!link||busy||!open)return;setBusy(true);setError('')
  try{const v=await rpc<{id:string}>(link.db,'cs_request_visit',{p_service_id:service.id,p_mode:mode,p_address:mode==='mobile'?street:null,p_city:area.city,p_state:area.state_code,p_lat:pin?.lat??null,p_lng:pin?.lng??null,p_expected_price:unit,p_request_key:key.current,p_scheduled_local:later?time:null,p_group_size:group,p_notes:notesFrom(service,answers,extra)||null,p_allergies:allergies||null,p_guardian_name:guardian||null,p_consent:consent});onBooked(v.id)}
  catch(x){setError(say(x,'The request was not sent. No visit was created.'))}finally{setBusy(false)}}
 return <div className="pv-back" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="pv-sheet" role="dialog" aria-modal="true" aria-label={service.name} data-service={service.id}>
  <header><div><small>{service.category}{service.group?` · ${service.group}`:''}</small><h2>{service.name}</h2><p>{priceText(service)}{service.minutes?<span> · {service.minutes} min</span>:null}</p></div><button type="button" className="pv-x" onClick={onClose} aria-label="Close">×</button></header>
  <ol className="pv-steps">{['Details','Where and when','Review'].map((l,i)=><li key={l} className={i===step?'on':i<step?'done':''} aria-current={i===step?'step':undefined}>{l}</li>)}</ol>
  <div className="pv-body" ref={body}>
   {!open&&<p className="pv-note" role="status"><b>Booking is closed for this service.</b> You can look through it. No request will be sent.</p>}
   {step===0&&<>{service.description&&<p className="pv-lead">{service.description}</p>}
    {questionsFor(service).map(q=>q.options?<fieldset key={q.id}><legend>{q.label}</legend><div className="pv-chips">{q.options.map(o=><button type="button" key={o} aria-pressed={answers[q.id]===o} onClick={()=>setAnswers({...answers,[q.id]:o})}>{o}</button>)}</div></fieldset>:<label key={q.id}>{q.label}<input value={answers[q.id]||''} maxLength={300} placeholder={q.placeholder} onChange={e=>setAnswers({...answers,[q.id]:e.target.value})}/></label>)}
    <label>Allergies or sensitivities<input value={allergies} maxLength={300} placeholder="Latex, fragrance, none" onChange={e=>setAllergies(e.target.value)}/></label>
    {minor&&<label>Parent or guardian who will be there<input value={guardian} onChange={e=>setGuardian(e.target.value)} placeholder="Full name"/></label>}
    {service.regulated&&<label className="pv-check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I agree to a licensed consultation before any treatment. This service can be booked only after that consultation is approved.</span></label>}
   </>}
   {step===1&&<>
    <fieldset><legend>Where</legend><div className="pv-chips">{service.mobile&&<button type="button" aria-pressed={mode==='mobile'} onClick={()=>setMode('mobile')}>At my location</button>}{service.studio&&<button type="button" aria-pressed={mode==='in_studio'} onClick={()=>setMode('in_studio')}>In studio</button>}</div></fieldset>
    <fieldset><legend>When</legend><div className="pv-chips"><button type="button" aria-pressed={!later} onClick={()=>setLater(false)}>As soon as possible</button><button type="button" aria-pressed={later} onClick={()=>setLater(true)}>Schedule</button></div></fieldset>
    {later&&<label>Date and time in {area.city}<input type="datetime-local" value={time} onChange={e=>setTime(e.target.value)}/></label>}
    <fieldset><legend>How many people?</legend><div className="pv-count"><button type="button" aria-label="Fewer people" disabled={group<2} onClick={()=>setGroup(group-1)}>−</button><b aria-live="polite">{group}</b><button type="button" aria-label="More people" disabled={group>29} onClick={()=>{setGroup(group+1);setLater(true)}}>+</button></div></fieldset>
    {mode==='mobile'&&<label>Street address<input value={street} autoComplete="street-address" placeholder="123 Peachtree St NE, Unit 4" onChange={e=>setStreet(e.target.value)}/></label>}
    {areas.length>1&&<label>City<select value={area.city+area.state_code} onChange={e=>{const a=areas.find(x=>x.city+x.state_code===e.target.value);if(a){setArea(a);setPin(null)}}}>{areas.map(a=><option key={a.city+a.state_code} value={a.city+a.state_code}>{a.city}, {a.state_code}</option>)}</select></label>}
    <div className="pv-pick"><div><b>{pin?'Location set':'Tap the map'}</b><button type="button" onClick={async()=>{setError('');try{setPin(await findMe())}catch(x){setError(say(x,'Tap the map to set your location.'))}}}>Use my location</button></div><VisitMap center={pin?[pin.lat,pin.lng]:[Number(area.center_lat),Number(area.center_lng)]} zoom={pin?14:11} pins={pin?[{...pin,kind:'you',label:'Your location'}]:[]} onPick={(lat,lng)=>{setPin({lat,lng});setError('')}} label="Tap to set your location"/></div>
   </>}
   {step===2&&<><dl className="pv-review"><div><dt>Service</dt><dd>{service.name}</dd></div><div><dt>Where</dt><dd>{mode==='mobile'?`${street}, ${area.city}`:'At the closest studio'}</dd></div><div><dt>When</dt><dd>{later?`${when(time)} (${area.city} time)`:'As soon as possible'}</dd></div>{group>1&&<div><dt>People</dt><dd>{group}</dd></div>}{questionsFor(service).filter(q=>answers[q.id]).map(q=><div key={q.id}><dt>{q.label.replace(/\?$/,'')}</dt><dd>{answers[q.id]}</dd></div>)}{allergies&&<div><dt>Allergies</dt><dd>{allergies}</dd></div>}
    <div className="pv-total"><dt>{quoted?total==null?'Price':'Estimate':'Price'}</dt><dd>{total==null?'Quoted by your professional':usd(total)}</dd></div></dl>
    <label>Anything else?<textarea value={extra} maxLength={600} placeholder="Parking, gate code, preferences" onChange={e=>setExtra(e.target.value)}/></label>
    <p className="pv-fine">{later?'The closest available professional is asked first and has 30 minutes to answer.':'The closest available professional is asked first and has 2 minutes to answer.'} {quoted?'You approve the quote before anything starts.':'You authorize payment after one accepts.'} Your address is shared only with the professional who accepts.</p></>}
  </div>
  <footer><Err>{error}</Err><div>{step>0&&<button type="button" className="pv-secondary" onClick={()=>to(step-1)}>Back</button>}{step<2?<button type="button" className="pv-primary" onClick={next}>Continue</button>:!open?<button type="button" className="pv-primary" disabled>Booking closed</button>:!signedIn?<button type="button" className="pv-primary" onClick={onSignIn}>Sign in to request</button>:<button type="button" className="pv-primary" disabled={busy} onClick={submit}>{busy?'Sending your request…':'Request visit'}</button>}</div></footer>
 </section></div>
}

function VisitView({link,id,onClose,onChange,onAgain}:{link:Connection;id:string;onClose:()=>void;onChange:()=>void;onAgain:()=>void}){
 const[v,setV]=useState<Visit|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[asking,setAsking]=useState(false),[stars,setStars]=useState(0),[review,setReview]=useState('')
 const load=useCallback(()=>rpc<Visit>(link.db,'cs_visit_live',{p_booking_id:id}).then(x=>{setV(x);setError('')}).catch(x=>setError(say(x,'Live status is not updating right now.'))),[link,id])
 useEffect(()=>{void load();const t=setInterval(load,5000);return()=>clearInterval(t)},[load])
 const act=async(f:()=>Promise<unknown>)=>{setBusy(true);setError('');try{await f();await load();onChange()}catch(x){setError(say(x,'That did not work. Try again.'))}finally{setBusy(false)}}
 if(!v)return <div className="pv-visit" role="dialog" aria-label="Visit"><section><button type="button" className="pv-x" onClick={onClose} aria-label="Close">×</button><p>Opening your visit…</p><Err>{error}</Err></section></div>
 const p=v.professional,rank=STEPS.findIndex(s=>s[0]===v.status),steps=v.mode==='mobile'?STEPS:STEPS.filter(s=>s[0]!=='en_route'),studio=p?.studio
 const pins=[...(studio?.lat!=null&&studio.lng!=null?[{lat:Number(studio.lat),lng:Number(studio.lng),kind:'provider' as const,label:studio.name||'Studio'}]:v.lat!=null&&v.lng!=null?[{lat:Number(v.lat),lng:Number(v.lng),kind:'you' as const,label:'Your location'}]:[]),...(v.position?[{lat:Number(v.position.lat),lng:Number(v.position.lng),kind:'provider' as const,label:p?.name}]:[])]
 const owes=v.status==='accepted'&&['fixed','accepted'].includes(v.quote_status)&&!['authorized','captured','released'].includes(v.payment||'')
 return <div className="pv-visit" role="dialog" aria-modal="true" aria-label={`${v.service} visit`}><div className="pv-visit-map">{pins.length?<VisitMap key={pins.length} center={[pins[0].lat,pins[0].lng]} zoom={13} pins={pins} fit label="Visit map"/>:null}</div><section>
  <header><div><small>{v.service}</small><h2>{STATUS[v.status]||v.status}</h2></div><button type="button" className="pv-x" onClick={onClose} aria-label="Close">×</button></header>
  {v.eta_minutes!=null&&<p className="pv-eta"><b>{v.eta_minutes} min</b> away, from their live location</p>}
  {v.status==='en_route'&&v.eta_minutes==null&&<p className="pv-fine">Arrival time shows when their location is live.</p>}
  {v.searching&&<p className="pv-search" role="status"><i/>Asking the closest professional first. {v.asked} asked so far.</p>}
  <ol className="pv-track">{steps.map(([s,l])=>{const i=STEPS.findIndex(x=>x[0]===s);return <li key={s} className={v.status==='canceled'?'':i<rank?'done':i===rank?'on':''}>{l}</li>})}</ol>
  {p&&<div className="pv-person"><i aria-hidden="true">{p.name[0]}</i><div><b>{p.name}</b><span>{p.rating?`★ ${Number(p.rating).toFixed(1)}`:'New to PRIVÉ'} · {p.visits||0} visit{p.visits===1?'':'s'}</span></div></div>}
  {studio?.address&&<p className="pv-note"><b>{studio.name||'Studio'}</b><br/>{studio.address}</p>}
  {v.quote_status==='needs_quote'&&v.status==='accepted'&&<p className="pv-search" role="status"><i/>{p?.name} is preparing your quote.</p>}
  {v.quote_status==='quoted'&&<div className="pv-ask"><p>Your quote: <b>{usd(v.price)}</b>{v.quote_note&&<><br/>{v.quote_note}</>}</p><button type="button" className="pv-primary" disabled={busy} onClick={()=>act(()=>rpc(link.db,'cs_accept_quote',{p_booking_id:id,p_amount:v.price}))}>Accept {usd(v.price)}</button></div>}
  {owes&&<div className="pv-ask"><p><b>{usd(v.price)}</b> is authorized before your professional starts, and charged after the visit.</p>{link.payments==='test'?<button type="button" className="pv-primary" disabled={busy} onClick={()=>act(async()=>{const{data,error}=await link.db.functions.invoke('luxe-payments',{body:{action:'authorize',booking_id:id}});if(error||data?.error)throw new Error(data?.error||'Payment is not available. Nothing was charged.')})}>Authorize test payment</button>:<p className="pv-fine">Payments are not connected yet. Nothing has been charged.</p>}</div>}
  <dl className="pv-review"><div><dt>When</dt><dd>{when(v.scheduled_at)}</dd></div><div><dt>Where</dt><dd>{v.mode==='mobile'?v.address:'In studio'}</dd></div>{v.group_size>1&&<div><dt>People</dt><dd>{v.group_size}</dd></div>}<div><dt>Price</dt><dd>{v.quote_status==='needs_quote'?'Waiting for quote':usd(v.price)}</dd></div></dl>
  {p&&LIVE.includes(v.status)&&<Chat link={link} visit={id} other={p.name}/>}
  {v.status==='completed'&&!v.rated&&<div className="pv-ask"><p>How was {p?.name}?</p><div className="pv-stars">{[1,2,3,4,5].map(n=><button type="button" key={n} aria-pressed={n<=stars} aria-label={`${n} star${n>1?'s':''}`} onClick={()=>setStars(n)}>★</button>)}</div><label>Review<textarea value={review} maxLength={1000} onChange={e=>setReview(e.target.value)}/></label><button type="button" className="pv-primary" disabled={!stars||busy} onClick={()=>act(()=>rpc(link.db,'cs_rate_booking',{p_booking_id:id,p_rating:stars,p_review:review||null}))}>Send review</button></div>}
  <Err>{error}</Err>
  {['completed','canceled'].includes(v.status)&&<button type="button" className="pv-secondary" onClick={onAgain}>Book again</button>}
  {p&&<Support link={link} visit={id}/>}
  {['requested','matched','accepted'].includes(v.status)&&(asking?<div className="pv-ask"><p>Cancel this visit?</p><div className="pv-row"><button type="button" className="pv-secondary" onClick={()=>setAsking(false)}>Keep it</button><button type="button" className="pv-danger" disabled={busy} onClick={()=>act(async()=>{await rpc(link.db,'cs_client_cancel',{p_booking_id:id,p_reason:'Canceled by client'});setAsking(false)})}>Cancel visit</button></div></div>:<button type="button" className="pv-link" onClick={()=>setAsking(true)}>Cancel this visit</button>)}
 </section></div>
}

export default function PriveApp({saved}:{saved:Service[]}){
 const account=useAccount(),{link,me,session,ready}=account
 const[rows,setRows]=useState(saved),[source,setSource]=useState<'Saved catalog'|'Live catalog'>('Saved catalog'),[open,setOpen]=useState<Set<string>>(new Set())
 const[tab,setTab]=useState<'home'|'services'|'visits'|'account'>('home'),[query,setQuery]=useState(''),[category,setCategory]=useState('All'),[sheet,setSheet]=useState<Service|null>(null),[visit,setVisit]=useState(''),[visits,setVisits]=useState<Row[]>([]),[me2,setHere]=useState<{lat:number;lng:number}|null>(null),[likes,setLikes]=useState<string[]>([])
 useEffect(()=>{const c=new AbortController();fetch('/api/prive-catalog',{signal:c.signal}).then(r=>r.ok?r.json():null).then(d=>{if(!c.signal.aborted&&Array.isArray(d)&&d.length){setRows(d);setSource('Live catalog')}}).catch(()=>{});connect().then(x=>x&&openServices(x.db).then(setOpen)).catch(()=>{})
  try{const a=JSON.parse(localStorage.getItem('prive.saved.v1')||'[]');if(Array.isArray(a))setLikes(a.filter(x=>typeof x==='string'))}catch{}
  return()=>c.abort()},[])
 const like=(id:string)=>setLikes(l=>{const n=l.includes(id)?l.filter(x=>x!==id):[...l,id];try{localStorage.setItem('prive.saved.v1',JSON.stringify(n))}catch{}return n})
 const loadVisits=useCallback(async()=>{if(!link||!me||me.role!=='client')return;const{data}=await link.db.from('cs_bookings').select('id,subcategory_id,status,scheduled_at,created_at,estimated_price,service_mode').eq('client_id',me.id).order('created_at',{ascending:false}).limit(100);if(data)setVisits(data as Row[])},[link,me])
 useEffect(()=>{void loadVisits();const t=setInterval(loadVisits,12000);return()=>clearInterval(t)},[loadVisits])
 useEffect(()=>{window.scrollTo({top:0})},[tab,category])
 const categories=useMemo(()=>CATEGORY_ORDER.filter(c=>rows.some(r=>r.category===c)).concat([...new Set(rows.map(r=>r.category))].filter(c=>!CATEGORY_ORDER.includes(c))),[rows])
 const found=useMemo(()=>{const n=query.trim().toLowerCase();return rows.filter(r=>(category==='All'||r.category===category||(category==='Saved'&&likes.includes(r.id)))&&(!n||`${r.name} ${r.category} ${r.group||''}`.toLowerCase().includes(n)))},[rows,query,category,likes])
 const quick=QUICK.map(id=>rows.find(r=>r.id===id)).filter(Boolean) as Service[]
 const popular=quick.length>=6?quick:categories.slice(0,8).map(c=>rows.find(r=>r.category===c)!).filter(Boolean)
 const live=visits.find(v=>LIVE.includes(v.status)),name=(id:string)=>rows.find(r=>r.id===id)?.name||'Visit'
 const tile=(s:Service)=><div key={s.id} className="pv-tile"><button type="button" data-service={s.id} onClick={()=>setSheet(s)}><small>{s.category}</small><strong>{s.name}</strong><span>{priceText(s)}</span>{!open.has(s.id)&&<em>Not open yet</em>}</button><button type="button" className="pv-like" aria-pressed={likes.includes(s.id)} aria-label={`${likes.includes(s.id)?'Remove':'Save'} ${s.name}`} onClick={()=>like(s.id)}>{likes.includes(s.id)?'♥':'♡'}</button></div>
 if(ready&&link&&me&&me.role!=='client')return <Lock role={me.role} link={link}/>
 if(ready&&link&&session&&!me)return <Problem text={account.error} link={link}/>
 return <div className="pv pv-app">
  <header className="pv-top"><button type="button" onClick={()=>setTab('home')} aria-label="PRIVÉ home"><Wordmark/></button><nav aria-label="Main">{([['home','Home'],['services','Services'],['visits','Visits'],['account',me?'Account':'Sign in']] as const).map(([id,l])=><button type="button" key={id} aria-current={tab===id?'page':undefined} onClick={()=>{if(id==='services')setCategory('All');setTab(id)}}>{l}</button>)}</nav></header>
  <main>
   {tab==='home'&&<>
    <section className="pv-hero"><VisitMap center={me2?[me2.lat,me2.lng]:[33.78,-84.386]} zoom={me2?13:11} pins={me2?[{...me2,kind:'you',label:'You'}]:[]} label="Map of Atlanta"/><div><h1>{me?.first_name?`What are we doing today, ${me.first_name}?`:'Your personal beauty concierge.'}</h1><p>At your location or in studio.</p><div className="pv-row"><button type="button" className="pv-primary" onClick={()=>{setCategory('All');setTab('services')}}>Book a visit</button><button type="button" className="pv-secondary" onClick={async()=>{try{setHere(await findMe())}catch{}}}>Use my location</button></div></div></section>
    {live&&<button type="button" className="pv-live" onClick={()=>setVisit(live.id)}><i/><span><b>{STATUS[live.status]}</b><small>{name(live.subcategory_id)}</small></span><strong>Open</strong></button>}
    {open.size===0&&<p className="pv-note" role="status"><b>Booking is not open yet.</b> Look through every service and price.</p>}
    <section><h2>Quick book</h2><div className="pv-grid">{popular.map(tile)}</div></section>
    <section><h2>All categories</h2><div className="pv-cats">{categories.map(c=><button type="button" key={c} data-category={c} onClick={()=>{setCategory(c);setTab('services')}}>{c}<small>{rows.filter(r=>r.category===c).length}</small></button>)}</div></section>
    <section className="pv-earn"><div><h2>Beauty professional?</h2><p>Bring your license and portfolio. Choose the visits you want.</p></div><a className="pv-secondary" href="/pro">Apply to PRIVÉ</a></section>
   </>}
   {tab==='services'&&<section><h1>Services</h1><input type="search" aria-label="Search services" placeholder="Silk press, gel manicure, fade…" value={query} onChange={e=>setQuery(e.target.value)}/><div className="pv-filter" role="group" aria-label="Category">{['All','Saved',...categories].map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="pv-fine" aria-live="polite">{found.length} services · {source}</p>{found.length?<div className="pv-grid">{found.map(tile)}</div>:<p className="pv-empty">{category==='Saved'?'Tap the heart on a service to save it here.':'Nothing matches that. Try a shorter word.'}</p>}</section>}
   {tab==='visits'&&<section><h1>Visits</h1>{!me?<div className="pv-empty"><p>Sign in to see your visits.</p><button type="button" className="pv-primary" onClick={()=>setTab('account')}>Sign in</button></div>:visits.length===0?<div className="pv-empty"><p>No visits yet.</p><button type="button" className="pv-primary" onClick={()=>setTab('services')}>See services</button></div>:<div className="pv-list">{visits.map(v=><button type="button" key={v.id} onClick={()=>setVisit(v.id)}><span><b>{name(v.subcategory_id)}</b><small>{STATUS[v.status]} · {when(v.scheduled_at||v.created_at)}</small></span><strong>{v.estimated_price==null?'Quote':usd(v.estimated_price)}</strong></button>)}</div>}</section>}
   {tab==='account'&&(!me||!link?<section className="pv-narrow"><SignIn link={link} title="Enter PRIVÉ" lead="Book, follow your visit live, and keep your favorites."/><p className="pv-fine">Professional? <a href="/pro">Sign in here</a>.</p></section>:<section className="pv-narrow"><h1>{[me.first_name,me.last_name].filter(Boolean).join(' ')||'Account'}</h1><p className="pv-fine">{me.email}</p><div className="pv-list"><button type="button" onClick={()=>{setCategory('Saved');setTab('services')}}><span><b>Saved services</b><small>{likes.length} on this device</small></span><strong>›</strong></button><button type="button" onClick={()=>setTab('visits')}><span><b>Visits</b><small>Past and upcoming</small></span><strong>›</strong></button><a href="/support.html"><span><b>Support</b><small>Get help</small></span><strong>›</strong></a><button type="button" onClick={async()=>{await link.db.auth.signOut();setTab('home')}}><span><b>Sign out</b><small>Professional work needs a professional account</small></span><strong>›</strong></button></div></section>)}
  </main>
  <footer className="pv-legal"><a href="/privacy.html">Privacy</a><a href="/support.html">Support</a></footer>
  {sheet&&<VisitSheet key={sheet.id} service={sheet} link={link||null} signedIn={Boolean(me)} open={open.has(sheet.id)} onClose={()=>setSheet(null)} onSignIn={()=>{setSheet(null);setTab('account')}} onBooked={id=>{setSheet(null);setVisit(id);void loadVisits()}}/>}
  {visit&&link&&<VisitView key={visit} link={link} id={visit} onClose={()=>{setVisit('');void loadVisits()}} onChange={loadVisits} onAgain={()=>{const s=rows.find(r=>r.id===visits.find(v=>v.id===visit)?.subcategory_id);setVisit('');if(s)setSheet(s)}}/>}
 </div>
}
