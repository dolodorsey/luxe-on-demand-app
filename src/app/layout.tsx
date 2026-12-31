import type {Metadata,Viewport} from 'next'
import '@/prive/prive.css'
import Install from '@/prive/Install'
export const metadata:Metadata={title:'PRIVÉ | Your personal beauty concierge',description:'Beauty, grooming and wellness visits at your location or in studio.',applicationName:'PRIVÉ',appleWebApp:{capable:true,title:'PRIVÉ',statusBarStyle:'black-translucent'},icons:{icon:'/prive-icon.svg',apple:'/prive-icon-180.png'}}
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#171713',viewportFit:'cover'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<Install/></body></html>}
