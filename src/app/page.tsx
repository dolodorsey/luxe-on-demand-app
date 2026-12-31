import PriveApp from '@/prive/PriveApp'
import saved from './preview.json'
import type {Service} from '@/prive/client'
export default function HomePage(){return <PriveApp saved={saved as Service[]}/>}
