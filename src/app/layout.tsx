import type { Metadata,Viewport } from 'next'
import './globals.css'
export const metadata:Metadata={title:'PRIVÉ | Your personal beauty concierge',description:'Explore beauty, grooming and wellness appointments at your location or in studio.',applicationName:'PRIVÉ'}
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#171713',viewportFit:'cover'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body style={{margin:0,background:'#faf8f2',color:'#171713'}}>{children}</body></html>
}
