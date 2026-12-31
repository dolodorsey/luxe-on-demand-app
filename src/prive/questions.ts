import type {Service} from './client'
export type Question={id:string;label:string;options?:string[];placeholder?:string}
const pick=(id:string,label:string,options:string[]):Question=>({id,label,options})
const write=(id:string,label:string,placeholder:string):Question=>({id,label,placeholder})
const LOOK=write('look','The look you want','Describe it, or paste a photo link')
const HAIR=[pick('texture','Hair texture',['Straight','Wavy','Curly','Coily']),pick('length','Hair length',['Short','Medium','Long']),LOOK]
const BY_CATEGORY:Record<string,Question[]>={
 hair:HAIR,
 makeup:[write('occasion','Occasion','Birthday, shoot, night out'),pick('finish','Finish',['Natural','Soft glam','Full glam']),write('shade','Foundation shade, if you know it','Brand and shade')],
 lashes:[pick('now','Wearing lashes now?',['None','Yes, need a fill','Yes, need removal']),pick('style','Style',['Natural','Classic','Full','Not sure'])],
 brows:[pick('shape','Brow goal',['Clean up','New shape','Fuller look']),pick('sensitive','Sensitive skin?',['No','Yes'])],
 nails:[pick('on','On your nails now',['Nothing','Polish or gel','Acrylic or tips']),pick('length','Length',['Short','Medium','Long']),LOOK],
 skincare:[pick('skin','Skin type',['Dry','Oily','Combination','Sensitive']),write('goal','What do you want to work on?','Breakouts, glow, dark spots')],
 waxing:[pick('last','Last wax',['First time','Under 4 weeks','Over 4 weeks']),pick('retinol','Using retinol or acids?',['No','Yes','Not sure'])],
 spray_tan:[pick('depth','Shade',['Light','Medium','Dark']),write('event','Is it for an event?','Date and outfit color')],
 mens_grooming:[write('style','The cut or service you want','Low fade, beard line-up'),pick('beard','Beard',['None','Trim','Keep length'])],
 bridal_events:[write('event','Event and date','Wedding, June 12'),LOOK],
 kids_teens:[write('age','Age of the child','9'),LOOK],
 massage:[pick('pressure','Pressure',['Light','Medium','Firm']),write('focus','Where should we focus?','Neck, lower back, legs'),write('health','Injuries or health conditions to know about','None, or tell us')],
 fitness:[write('goal','Your goal','Strength, weight, recovery'),pick('level','Experience',['New to it','Some','Advanced']),write('health','Injuries or health conditions to know about','None, or tell us')],
 beauty_concierge:[write('plan','What are we planning?','Trip, event, monthly care'),write('dates','Dates','June 4 to 8')],
 aesthetics_consult:[write('goal','What do you want to discuss?','Areas and goals'),pick('before','Had this before?',['No','Yes'])],
}
export const questionsFor=(s:Service)=>BY_CATEGORY[s.category_id]||[LOOK]
export const notesFrom=(s:Service,a:Record<string,string>,extra:string)=>[...questionsFor(s).filter(q=>a[q.id]?.trim()).map(q=>`${q.label.replace(/\?$/,'')}: ${a[q.id].trim()}`),extra.trim()&&`Notes: ${extra.trim()}`].filter(Boolean).join('\n')
