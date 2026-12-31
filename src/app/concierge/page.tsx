import type {Metadata} from 'next'
import ConciergeApp from '@/prive/Concierge'
export const metadata:Metadata={title:'PRIVÉ admin',robots:{index:false,follow:false}}
export default function ConciergePage(){return <ConciergeApp/>}
