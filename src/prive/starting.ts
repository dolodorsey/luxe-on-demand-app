// The founder's starting list: 11 provider types and the services each one offers. The database holds the same list and refuses to open anything else.
import list from './starting-services.json'
import type {Service} from './client'

export type ProviderType={id:string;name:string;offers:string;services:string[]}
export const TYPES:ProviderType[]=list.types
export const offersOf=(name:string)=>TYPES.find(t=>t.name===name)?.offers||''
// Prices come from the catalog. A service that is not priced yet is quoted by the professional.
export function startingRows(rows:Service[]):Service[]{
 const known=new Map<string,Service>([...(list.added.map(s=>({...s,category:''})) as unknown as Service[]),...rows].map(r=>[r.id,r]))
 return TYPES.flatMap(t=>t.services.flatMap(id=>{const s=known.get(id);return s?[{...s,category:t.name}]:[]}))
}
