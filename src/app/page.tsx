import Concierge from './Concierge'
import type { Service } from './Concierge'
export const dynamic='force-dynamic'
export default async function HomePage(){
 const key=process.env.PRIVE_SUPABASE_PUBLISHABLE_KEY
 let rows:Service[]=key?[]:(await import('./preview.json')).default
 if(key)try{
  const response=await fetch('https://dzlmtvodpyhetvektfuo.supabase.co/rest/v1/cs_subcategories?select=id,name,mobile_available,in_studio_available,regulated,cs_categories(name)&is_active=eq.true&order=name,id',{headers:{apikey:key},cache:'no-store',signal:AbortSignal.timeout(5000)})
  if(response.ok){
   const data=await response.json()
   rows=data.map((r:Service & {cs_categories:{name:string},mobile_available:boolean,in_studio_available:boolean})=>({id:r.id,name:r.name,category:r.cs_categories.name,mobile:r.mobile_available,studio:r.in_studio_available,regulated:r.regulated}))
  }
 }catch{rows=[]}
 return <Concierge rows={rows}/>
}
