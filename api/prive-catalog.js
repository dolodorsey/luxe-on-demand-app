module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const key=process.env.PRIVE_SUPABASE_PUBLISHABLE_KEY
 if(!key)return res.status(503).json({status:'unconfigured'})
 try{
 const r=await fetch('https://dzlmtvodpyhetvektfuo.supabase.co/rest/v1/cs_subcategories?select=id,name,description,category_id,parent_subcategory,price_model,base_price,mobile_fee,duration_minutes,mobile_available,in_studio_available,regulated,cs_categories(name)&is_active=eq.true&order=name,id',{headers:{apikey:key},signal:AbortSignal.timeout(4500)})
 if(!r.ok)throw Error()
 const rows=await r.json()
 return res.status(200).json(rows.map(s=>({id:s.id,name:s.name,category:s.cs_categories.name,category_id:s.category_id,group:s.parent_subcategory,description:s.description,price_model:s.price_model,price:s.base_price,mobile_fee:s.mobile_fee||0,minutes:s.duration_minutes,mobile:s.mobile_available,studio:s.in_studio_available,regulated:s.regulated})))
 }catch{return res.status(503).json({status:'unavailable'})}
}
