import type {Metadata} from 'next'
import ProApp from '@/prive/Pro'
import saved from '../preview.json'
import type {Service} from '@/prive/client'
export const metadata:Metadata={title:'PRIVÉ for professionals'}
export default function ProPage(){return <ProApp saved={saved as Service[]}/>}
