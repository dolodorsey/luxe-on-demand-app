import {createClient,type SupabaseClient} from '@supabase/supabase-js'

export type Service={id:string;name:string;category:string;category_id:string;group:string|null;description:string|null;price_model:string;price:number;mobile_fee:number;minutes:number|null;mobile:boolean;studio:boolean;regulated:boolean}
export type Territory={city:string;state_code:string;center_lat:number;center_lng:number}
export type Visit={id:string;role:'client'|'professional';status:string;mode:'mobile'|'in_studio';service:string;category:string;price:number|null;quote_status:string;quote_note:string|null;group_size:number;scheduled_at:string|null;created_at:string;payment:string|null;searching:boolean;asked:number;rated:boolean;address?:string|null;lat?:number|null;lng?:number|null;notes?:string|null;allergies?:string|null;client?:string
 professional?:{name:string;rating:number|null;visits:number;studio:{name:string|null;address:string|null;lat:number|null;lng:number|null}|null};position?:{lat:number;lng:number;updated_at:string}|null;eta_minutes?:number|null}
export type Connection={db:SupabaseClient;payments:'test'|'off'}

let pending:Promise<Connection|null>|null=null
// Null means this deployment has no key: the catalog still opens, but nobody can sign in or book.
export const connect=()=>pending??=fetch('/api/prive-config',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(c=>c?.url&&c?.key?{db:createClient(c.url,c.key,{auth:{storageKey:'prive.auth'}}),payments:c.payments==='test'?'test' as const:'off' as const}:null).catch(()=>null)

export const rpc=async<T,>(db:SupabaseClient,name:string,args:Record<string,unknown>={}):Promise<T>=>{
 const{data,error}=await db.rpc(name,args)
 if(error)throw new Error(error.code==='PGRST202'?'This is not switched on yet. Nothing was changed.':error.message)
 return data as T
}
export const openServices=async(db:SupabaseClient)=>{const{data,error}=await db.rpc('cs_open_services');return new Set<string>(error||!Array.isArray(data)?[]:data.map((x:any)=>String(typeof x==='string'?x:x?.cs_open_services??'')).filter(Boolean))}

export const usd=(n:number|null|undefined)=>n==null?'':`$${Number(n).toLocaleString('en-US',{minimumFractionDigits:Number(n)%1?2:0,maximumFractionDigits:2})}`
export const priceText=(s:Service)=>s.price_model==='custom_quote'?'Custom quote':`${s.price_model==='starting_at'?'From ':''}${usd(s.price)}${s.price_model==='hourly'?' / hour':''}`
// Exactly what the server charges per person; null means a professional quotes it.
export const unitPrice=(s:Service,mode:string)=>s.price_model==='custom_quote'?null:Number(s.price)+(mode==='mobile'?Number(s.mobile_fee||0):0)
export const forMinors=(s:Service)=>s.category_id==='kids_teens'||/\b(kid|kids|teen|child|children|prom)/i.test(s.name)
export const say=(e:unknown,fallback:string)=>(e as any)?.message?String((e as any).message):fallback
export const when=(v:string|null|undefined)=>v?new Date(v).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'As soon as possible'
export const findMe=()=>new Promise<{lat:number;lng:number}>((ok,no)=>{if(!navigator.geolocation)return no(new Error('This device does not share location. Tap the map instead.'));navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lng:p.coords.longitude}),()=>no(new Error('Location is turned off. Tap the map instead.')),{enableHighAccuracy:true,timeout:10000,maximumAge:30000})})
export const STATUS:Record<string,string>={requested:'Finding your professional',matched:'Matched',accepted:'Confirmed',en_route:'On the way',arrived:'Arrived',in_progress:'In progress',completed:'Complete',canceled:'Canceled',disputed:'With concierge',no_show:'Missed'}
