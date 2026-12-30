module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 let database='unconfigured'
 const key=process.env.PRIVE_SUPABASE_PUBLISHABLE_KEY
 if(key)try{
 const r=await fetch('https://dzlmtvodpyhetvektfuo.supabase.co/rest/v1/cs_subcategories?select=id&is_active=eq.true&limit=1',{headers:{apikey:key},signal:AbortSignal.timeout(4500)})
 database=r.ok&&(await r.json()).length?'reachable':'unavailable'
 }catch{database='unavailable'}
 res.status(database==='reachable'?200:503).json({app:'PRIVÉ',database,launch_ready:false,booking:'closed'})
}