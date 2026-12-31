import type {MetadataRoute} from 'next'
export const dynamic='force-static'
export default function manifest():MetadataRoute.Manifest{return{id:'/',name:'PRIVÉ',short_name:'PRIVÉ',description:'Your personal beauty concierge. Beauty, grooming and wellness at your location or in studio.',start_url:'/?source=pwa',scope:'/',display:'standalone',orientation:'portrait-primary',background_color:'#faf8f2',theme_color:'#171713',categories:['beauty','lifestyle'],prefer_related_applications:false,
 icons:[{src:'/prive-icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/prive-icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},{src:'/prive-icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}}
