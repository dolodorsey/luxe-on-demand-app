// 2027-launch-v1: approved read-only pricing reference. NOT a checkout source.
// Release gate: render and validate on the correct brand deployment; no bookings enabled here.
import React from 'react'
type Rate = {type:string; profession:string; service:string; min:number|null; max:number|null; unit:string; open:boolean; id:string; mode:string}
const rates: Rate[] = [
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Silk press",
    "min": 125,
    "max": 175,
    "unit": "range",
    "open": false,
    "id": "prive_hairstylist_silk_press",
    "mode": "range"
  },
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Braids",
    "min": 150,
    "max": 350,
    "unit": "range",
    "open": false,
    "id": "prive_hairstylist_braids",
    "mode": "range"
  },
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Loc retwist",
    "min": 100,
    "max": 175,
    "unit": "range",
    "open": false,
    "id": "prive_hairstylist_loc_retwist",
    "mode": "range"
  },
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Wig installation",
    "min": 125,
    "max": 250,
    "unit": "range",
    "open": false,
    "id": "prive_hairstylist_wig_installation",
    "mode": "range"
  },
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Extensions",
    "min": 200,
    "max": 500,
    "unit": "starting",
    "open": true,
    "id": "prive_hairstylist_extensions",
    "mode": "starting_at"
  },
  {
    "type": "hairstylist",
    "profession": "Hairstylist",
    "service": "Coloring",
    "min": 125,
    "max": 350,
    "unit": "starting",
    "open": true,
    "id": "prive_hairstylist_coloring",
    "mode": "starting_at"
  },
  {
    "type": "barber",
    "profession": "Barber",
    "service": "Standard haircut",
    "min": 65,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_barber_standard_haircut",
    "mode": "flat"
  },
  {
    "type": "barber",
    "profession": "Barber",
    "service": "Fade",
    "min": 75,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_barber_fade",
    "mode": "flat"
  },
  {
    "type": "barber",
    "profession": "Barber",
    "service": "Beard grooming",
    "min": 35,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_barber_beard_grooming",
    "mode": "flat"
  },
  {
    "type": "barber",
    "profession": "Barber",
    "service": "Haircut & beard",
    "min": 95,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_barber_haircut_beard",
    "mode": "flat"
  },
  {
    "type": "barber",
    "profession": "Barber",
    "service": "Hot towel shave",
    "min": 55,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_barber_hot_towel_shave",
    "mode": "flat"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Manicure",
    "min": 50,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_nail_technician_manicure",
    "mode": "flat"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Pedicure",
    "min": 75,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_nail_technician_pedicure",
    "mode": "flat"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Gel manicure",
    "min": 70,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_nail_technician_gel_manicure",
    "mode": "flat"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Acrylic full set",
    "min": 95,
    "max": 150,
    "unit": "range",
    "open": false,
    "id": "prive_nail_technician_acrylic_full_set",
    "mode": "range"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Acrylic fill-in",
    "min": 65,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_nail_technician_acrylic_fill_in",
    "mode": "flat"
  },
  {
    "type": "nail_technician",
    "profession": "Nail Technician",
    "service": "Mani-pedi combination",
    "min": 115,
    "max": 150,
    "unit": "range",
    "open": false,
    "id": "prive_nail_technician_mani_pedi_combination",
    "mode": "range"
  },
  {
    "type": "makeup_artist",
    "profession": "Makeup Artist",
    "service": "Natural glam",
    "min": 110,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_makeup_artist_natural_glam",
    "mode": "flat"
  },
  {
    "type": "makeup_artist",
    "profession": "Makeup Artist",
    "service": "Full glam",
    "min": 150,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_makeup_artist_full_glam",
    "mode": "flat"
  },
  {
    "type": "makeup_artist",
    "profession": "Makeup Artist",
    "service": "Editorial makeup",
    "min": 200,
    "max": null,
    "unit": "starting",
    "open": true,
    "id": "prive_makeup_artist_editorial_makeup",
    "mode": "starting_at"
  },
  {
    "type": "makeup_artist",
    "profession": "Makeup Artist",
    "service": "Bridal makeup",
    "min": 250,
    "max": 400,
    "unit": "range",
    "open": false,
    "id": "prive_makeup_artist_bridal_makeup",
    "mode": "range"
  },
  {
    "type": "lash_technician",
    "profession": "Lash Technician",
    "service": "Classic full set",
    "min": 125,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_lash_technician_classic_full_set",
    "mode": "flat"
  },
  {
    "type": "lash_technician",
    "profession": "Lash Technician",
    "service": "Hybrid full set",
    "min": 150,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_lash_technician_hybrid_full_set",
    "mode": "flat"
  },
  {
    "type": "lash_technician",
    "profession": "Lash Technician",
    "service": "Volume full set",
    "min": 185,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_lash_technician_volume_full_set",
    "mode": "flat"
  },
  {
    "type": "lash_technician",
    "profession": "Lash Technician",
    "service": "Lash fills",
    "min": 75,
    "max": 100,
    "unit": "range",
    "open": false,
    "id": "prive_lash_technician_lash_fills",
    "mode": "range"
  },
  {
    "type": "lash_technician",
    "profession": "Lash Technician",
    "service": "Lash lift",
    "min": 85,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_lash_technician_lash_lift",
    "mode": "flat"
  },
  {
    "type": "brow_specialist",
    "profession": "Brow Specialist",
    "service": "Brow shaping",
    "min": 30,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_brow_specialist_brow_shaping",
    "mode": "flat"
  },
  {
    "type": "brow_specialist",
    "profession": "Brow Specialist",
    "service": "Threading",
    "min": 35,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_brow_specialist_threading",
    "mode": "flat"
  },
  {
    "type": "brow_specialist",
    "profession": "Brow Specialist",
    "service": "Tinting",
    "min": 50,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_brow_specialist_tinting",
    "mode": "flat"
  },
  {
    "type": "brow_specialist",
    "profession": "Brow Specialist",
    "service": "Lamination",
    "min": 95,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_brow_specialist_lamination",
    "mode": "flat"
  },
  {
    "type": "brow_specialist",
    "profession": "Brow Specialist",
    "service": "Complete brow package",
    "min": 125,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_brow_specialist_complete_brow_package",
    "mode": "flat"
  },
  {
    "type": "esthetician",
    "profession": "Esthetician",
    "service": "Express facial",
    "min": 85,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_esthetician_express_facial",
    "mode": "flat"
  },
  {
    "type": "esthetician",
    "profession": "Esthetician",
    "service": "Signature facial",
    "min": 135,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_esthetician_signature_facial",
    "mode": "flat"
  },
  {
    "type": "esthetician",
    "profession": "Esthetician",
    "service": "Deep-cleansing facial",
    "min": 150,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_esthetician_deep_cleansing_facial",
    "mode": "flat"
  },
  {
    "type": "esthetician",
    "profession": "Esthetician",
    "service": "Exfoliation treatment",
    "min": 100,
    "max": 175,
    "unit": "range",
    "open": false,
    "id": "prive_esthetician_exfoliation_treatment",
    "mode": "range"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Facial waxing",
    "min": 25,
    "max": 50,
    "unit": "range",
    "open": false,
    "id": "prive_waxing_specialist_facial_waxing",
    "mode": "range"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Underarm waxing",
    "min": 35,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_waxing_specialist_underarm_waxing",
    "mode": "flat"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Brazilian waxing",
    "min": 85,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_waxing_specialist_brazilian_waxing",
    "mode": "flat"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Full-leg waxing",
    "min": 95,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_waxing_specialist_full_leg_waxing",
    "mode": "flat"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Full-body waxing",
    "min": 225,
    "max": null,
    "unit": "starting",
    "open": true,
    "id": "prive_waxing_specialist_full_body_waxing",
    "mode": "starting_at"
  },
  {
    "type": "waxing_specialist",
    "profession": "Waxing Specialist",
    "service": "Sugaring",
    "min": 45,
    "max": 125,
    "unit": "range",
    "open": false,
    "id": "prive_waxing_specialist_sugaring",
    "mode": "range"
  },
  {
    "type": "massage_therapist",
    "profession": "Massage Therapist",
    "service": "Relaxation, 60 min",
    "min": 135,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_massage_therapist_relaxation_60_min",
    "mode": "flat"
  },
  {
    "type": "massage_therapist",
    "profession": "Massage Therapist",
    "service": "Deep tissue, 60 min",
    "min": 155,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_massage_therapist_deep_tissue_60_min",
    "mode": "flat"
  },
  {
    "type": "massage_therapist",
    "profession": "Massage Therapist",
    "service": "Sports massage, 60 min",
    "min": 155,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_massage_therapist_sports_massage_60_min",
    "mode": "flat"
  },
  {
    "type": "massage_therapist",
    "profession": "Massage Therapist",
    "service": "Massage, 90 min",
    "min": 195,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_massage_therapist_massage_90_min",
    "mode": "flat"
  },
  {
    "type": "massage_therapist",
    "profession": "Massage Therapist",
    "service": "Couples massage, 60 min",
    "min": 275,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_massage_therapist_couples_massage_60_min",
    "mode": "flat"
  },
  {
    "type": "spray_tan_specialist",
    "profession": "Spray Tan Specialist",
    "service": "Standard spray tan",
    "min": 85,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_spray_tan_specialist_standard_spray_tan",
    "mode": "flat"
  },
  {
    "type": "spray_tan_specialist",
    "profession": "Spray Tan Specialist",
    "service": "Express spray tan",
    "min": 105,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_spray_tan_specialist_express_spray_tan",
    "mode": "flat"
  },
  {
    "type": "spray_tan_specialist",
    "profession": "Spray Tan Specialist",
    "service": "Premium body bronzing",
    "min": 125,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_spray_tan_specialist_premium_body_bronzing",
    "mode": "flat"
  },
  {
    "type": "personal_trainer",
    "profession": "Personal Trainer",
    "service": "Private session, 60 min",
    "min": 95,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_personal_trainer_private_session_60_min",
    "mode": "flat"
  },
  {
    "type": "personal_trainer",
    "profession": "Personal Trainer",
    "service": "Athletic conditioning",
    "min": 125,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_personal_trainer_athletic_conditioning",
    "mode": "flat"
  },
  {
    "type": "personal_trainer",
    "profession": "Personal Trainer",
    "service": "Couples training",
    "min": 150,
    "max": null,
    "unit": "flat",
    "open": false,
    "id": "prive_personal_trainer_couples_training",
    "mode": "flat"
  },
  {
    "type": "personal_trainer",
    "profession": "Personal Trainer",
    "service": "Group training",
    "min": 40,
    "max": null,
    "unit": "per person",
    "open": false,
    "id": "prive_personal_trainer_group_training",
    "mode": "unit_rate"
  }
]
const guidance: [string,number|null,string][] = [
  [
    "Mobile appointment minimum",
    75,
    "USD / mobile visit"
  ],
  [
    "Same-day priority",
    25,
    "USD"
  ],
  [
    "Early morning / after-hours",
    35,
    "USD"
  ],
  [
    "Guaranteed priority when available",
    50,
    "USD"
  ],
  [
    "Extended travel",
    2,
    "USD / mile outside zone"
  ],
  [
    "Holiday surcharge",
    0.25,
    "percent"
  ],
  [
    "Additional customer at same location discount",
    0.1,
    "percent of additional service"
  ],
  [
    "Premium hair, extensions or specialty products",
    null,
    "Separate quote"
  ],
  [
    "Gentleman's Experience",
    135,
    "Package"
  ],
  [
    "Glam Experience",
    249,
    "Package"
  ],
  [
    "Self-Care Experience",
    249,
    "Package"
  ],
  [
    "Date Night Experience",
    299,
    "Package"
  ],
  [
    "VIP Experience",
    499,
    "Package starting at"
  ]
]
const money=(v:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:Number.isInteger(v)?0:2}).format(v)
function display(r:Rate):string {
 if(r.min===null) return 'Request a quote'
 const amount=r.max!==null ? money(r.min)+'–'+money(r.max)+(r.open?'+':'') : (r.open?'From ':'')+money(r.min);
 const suffix=r.unit==='range'||r.unit==='flat'||r.unit==='starting'?'': ' / '+r.unit.replace(/ starting$/, '')
 return amount+suffix
}
export default function PriveApprovedPricing(){
 const professions=Array.from(new Set(rates.map(r=>r.profession)))
 return <main style={{maxWidth:900,margin:'0 auto',padding:'32px 20px',color:'#f5f5f5',background:'#111',minHeight:'100vh',fontFamily:'inherit'}}>
 <h1 style={{color:'#af8d45',fontSize:32,marginBottom:8}}>PRIVÉ Pricing</h1>
 <p>Atlanta · 2027 launch pricing reference</p>
 <p>Suggested rates only. Final price depends on service scope and provider confirmation. No booking or payment is created from this guide.</p>
 {professions.map(profession=><section key={profession} aria-label={profession} style={{marginTop:28}}>
 <h2 style={{fontSize:20,marginBottom:8}}>{profession}</h2>
 <dl style={{margin:0}}>{rates.filter(r=>r.profession===profession).map(r=><div key={r.id} style={{display:'flex',justifyContent:'space-between',gap:20,padding:'12px 0',borderBottom:'1px solid #333'}}><dt>{r.service}</dt><dd style={{margin:0,textAlign:'right',fontWeight:600}}>{display(r)}</dd></div>)}</dl>
 </section>)}
 <section style={{marginTop:32}} aria-label="Fees and policies"><h2>Fees, packages and policies</h2><dl style={{margin:0}}>{guidance.map(([label,value,unit])=><div key={label} style={{display:'flex',justifyContent:'space-between',gap:20,padding:'12px 0',borderBottom:'1px solid #333'}}><dt>{label}</dt><dd style={{margin:0,textAlign:'right'}}>{value===null?unit:unit.includes('percent')?String(Math.round(value*100))+'%'+(unit==='percent'?'':' '+unit.replace('percent','').trim()):unit==='hours'?String(value)+' hours':money(value)+(unit==='USD'?'':' · '+unit)}</dd></div>)}</dl></section>
 </main>
}
