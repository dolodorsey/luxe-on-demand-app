import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>readFileSync(p,'utf8')
const prive=readdirSync('src/prive').map(f=>[`src/prive/${f}`,read(`src/prive/${f}`)]),pages=['src/app/page.tsx','src/app/pro/page.tsx','src/app/concierge/page.tsx','src/app/auth/confirm/page.tsx','src/app/layout.tsx','src/app/manifest.ts'].map(f=>[f,read(f)])
for(const[f,t]of[...prive,...pages]){
 assert.ok(!/luxe-mobility|luxe-driver|LuxeMobility|lm_|black-car|cxdqkjvtpilvouwtbgdy/.test(t),`${f} must not use ride code or the ride backend`)
 assert.ok(!/sb_publishable_[A-Za-z0-9]|sb_secret_|eyJhbGci/.test(t),`${f} must not contain a key`)
}
for(const f of['health','prive-catalog','prive-config']){const t=read(`api/${f}.js`);assert.ok(t.includes('PRIVE_SUPABASE_PUBLISHABLE_KEY')&&t.includes('dzlmtvodpyhetvektfuo')&&t.includes('503'),`${f} must fail closed without a key`);assert.ok(!/sb_publishable_[A-Za-z0-9]/.test(t),`${f} contains a key`)}
assert.match(read('api/health.js'),/launch_ready:false,booking:'closed'/)
const saved=JSON.parse(read('src/app/preview.json'));assert.equal(saved.length,292);assert.equal(new Set(saved.map(s=>s.id)).size,292);assert.equal(new Set(saved.map(s=>s.category)).size,13)
const up=read('supabase/pending/20261230_prive_sos_parity.up.sql')
assert.equal([...up.matchAll(/insert into public\.cs_service_launch\(/g)].length,1,'only the admin switch may write the launch list')
assert.equal([...up.matchAll(/insert into private\.cs_admin_emails/g)].length,0,'admin emails are added at release, not in code')
assert.ok(!readdirSync('supabase/migrations').some(f=>f.includes('prive_sos')),'test-only database files must stay out of migrations')
const list=JSON.parse(read('src/prive/starting-services.json')),listed=list.types.flatMap(t=>t.services),known=new Set([...saved,...list.added].map(s=>s.id))
assert.deepEqual(list.types.map(t=>t.name),['Hairstylist','Barber','Nail Technician','Makeup Artist','Lash Technician','Brow Specialist','Esthetician','Waxing Specialist','Massage Therapist','Spray Tan Specialist','Personal Trainer'])
assert.equal(new Set(listed).size,listed.length);assert.deepEqual(listed.filter(id=>!known.has(id)),[])
assert.deepEqual(saved.filter(s=>s.regulated&&listed.includes(s.id)),[],'medical services are not on the starting list')
for(const t of list.types){assert.ok(up.includes(`('${t.id}','${t.name}'`));t.services.forEach((id,i)=>assert.ok(up.includes(`('${t.id}','${id}',${i+1})`),`${id} differs between the app and the database file`))}
assert.match(up,/service_id text primary key references public\.cs_provider_type_services\(service_id\)/)
const app=prive.map(x=>x[1]).join('\n');assert.ok(!/cs_request_booking|cs_available_requests|cs_accept_request/.test(app),'booking must use IDs, not names')
console.log('PRIVÉ contract: PASS')
