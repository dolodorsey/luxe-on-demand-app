// Gives the browser the public address and publishable key set for this deployment. No secret is ever returned.
module.exports=function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const key=process.env.PRIVE_SUPABASE_PUBLISHABLE_KEY||''
 if(!key.startsWith('sb_publishable_'))return res.status(503).json({status:'unconfigured'})
 return res.status(200).json({url:'https://dzlmtvodpyhetvektfuo.supabase.co',key,payments:process.env.PRIVE_PAYMENTS==='test'?'test':'off'})
}
