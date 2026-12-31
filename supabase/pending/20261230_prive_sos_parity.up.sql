-- PRIVÉ: S.O.S. parity (additive, cs_* only). See README.md. Rollback: *.down.sql
begin;
create schema if not exists private;
grant usage on schema private to authenticated,service_role;

-- 0. The founder's starting list (30 December 2026): 11 provider types and their services. Same list as src/prive/starting-services.json.
--    Existing services keep their price. New ones are quoted by the professional until an admin sets a price. The rest stay in the catalog, not offered.
create table if not exists public.cs_provider_types(id text primary key,name text not null unique,offers text not null,sort_order integer not null);
create table if not exists public.cs_provider_type_services(type_id text not null references public.cs_provider_types(id),service_id text primary key references public.cs_subcategories(id),sort_order integer not null);
alter table public.cs_provider_types enable row level security; alter table public.cs_provider_type_services enable row level security;
insert into public.cs_provider_types(id,name,offers,sort_order) values
('hairstylist','Hairstylist','Braids, locs, wigs, extensions, silk presses, coloring',10),
('barber','Barber','Haircuts, fades, beard grooming, shaves',20),
('nail_technician','Nail Technician','Manicures, pedicures, acrylics, gel',30),
('makeup_artist','Makeup Artist','Glam, bridal, editorial makeup',40),
('lash_technician','Lash Technician','Extensions, fills, lash lifts',50),
('brow_specialist','Brow Specialist','Shaping, threading, tinting, lamination',60),
('esthetician','Esthetician','Facials, skincare, exfoliation',70),
('waxing_specialist','Waxing Specialist','Facial waxing, body waxing, sugaring',80),
('massage_therapist','Massage Therapist','Relaxation, sports, deep tissue massage',90),
('spray_tan_specialist','Spray Tan Specialist','Spray tanning, body bronzing',100),
('personal_trainer','Personal Trainer','Private fitness training and conditioning',110)
on conflict(id) do update set name=excluded.name,offers=excluded.offers,sort_order=excluded.sort_order;
insert into public.cs_categories(id,name,description,sort_order) values('massage','Massage','Relaxation, sports and deep tissue massage',14),('fitness','Personal Training','Private fitness training and conditioning',15) on conflict(id) do nothing;
insert into public.cs_subcategories(id,category_id,name,description,parent_subcategory,price_model,base_price,mobile_available,in_studio_available,regulated,sort_order) values
('sk_exfoliation','skincare','Exfoliation Treatment','Gentle exfoliation for smooth, fresh skin','Targeted','custom_quote',null,true,true,false,501),
('ms_relaxation','massage','Relaxation Massage','Slow, calming full body massage','Massage','custom_quote',null,true,true,false,502),
('ms_sports','massage','Sports Massage','Focused work for training and recovery','Massage','custom_quote',null,true,true,false,503),
('ms_deep_tissue','massage','Deep Tissue Massage','Firm pressure for tight muscles','Massage','custom_quote',null,true,true,false,504),
('ft_private_training','fitness','Private Fitness Training','One on one training built around your goal','Training','custom_quote',null,true,true,false,505),
('ft_conditioning','fitness','Conditioning Session','Strength, stamina and mobility work','Training','custom_quote',null,true,true,false,506)
on conflict(id) do nothing;
insert into public.cs_provider_type_services(type_id,service_id,sort_order) values
('hairstylist','hair_boho_braids',1),('hairstylist','hair_box_braids',2),('hairstylist','hair_cornrows',3),('hairstylist','hair_feed_in',4),('hairstylist','hair_fulani',5),('hairstylist','hair_goddess',6),('hairstylist','hair_jumbo',7),('hairstylist','hair_kids_braids',8),('hairstylist','hair_knotless',9),('hairstylist','hair_lemonade',10),('hairstylist','hair_micro',11),('hairstylist','hair_stitch',12),('hairstylist','hair_straight_backs',13),('hairstylist','hair_tribal',14),('hairstylist','hair_boho_twists',15),('hairstylist','hair_butterfly_locs',16),('hairstylist','hair_faux_locs',17),('hairstylist','hair_havana',18),('hairstylist','hair_invisible_locs',19),('hairstylist','hair_marley',20),('hairstylist','hair_passion_twists',21),('hairstylist','hair_senegalese',22),('hairstylist','hair_soft_locs',23),('hairstylist','hair_starter_twists',24),('hairstylist','hair_two_strand',25),('hairstylist','hair_barrel_style',26),('hairstylist','hair_instant_locs',27),('hairstylist','hair_interlock',28),('hairstylist','hair_loc_detox',29),('hairstylist','hair_loc_ext_consult',30),('hairstylist','hair_loc_repair',31),('hairstylist','hair_loc_retwist',32),('hairstylist','hair_loc_style',33),('hairstylist','hair_starter_locs',34),('hairstylist','hair_two_strand_loc',35),('hairstylist','hair_bundle_color_consult',36),('hairstylist','hair_clip_in',37),('hairstylist','hair_closure_sewin',38),('hairstylist','hair_frontal_sewin',39),('hairstylist','hair_leave_out',40),('hairstylist','hair_microlink_consult',41),('hairstylist','hair_quick_weave',42),('hairstylist','hair_tape_in',43),('hairstylist','hair_traditional_sewin',44),('hairstylist','hair_wig_custom',45),('hairstylist','hair_wig_install',46),('hairstylist','hair_wig_maintenance',47),('hairstylist','hair_wig_revamp',48),('hairstylist','hair_bounce_curl',49),('hairstylist','hair_flat_iron',50),('hairstylist','hair_press_curl',51),('hairstylist','hair_roller_set',52),('hairstylist','hair_blowout',53),('hairstylist','hair_silk_press',54),('hairstylist','hair_thermal',55),('hairstylist','hair_wrap',56),('hairstylist','hair_balayage_consult',57),('hairstylist','hair_bleach_consult',58),('hairstylist','hair_custom_color_consult',59),('hairstylist','hair_gloss',60),('hairstylist','hair_gray_coverage',61),('hairstylist','hair_highlights',62),('hairstylist','hair_root_touchup',63),('hairstylist','hair_single_color',64),('hairstylist','hair_toner',65),('hairstylist','hair_vivid_consult',66),('hairstylist','hair_bantu_knots',67),('hairstylist','hair_braid_out',68),('hairstylist','hair_curl_def',69),('hairstylist','hair_finger_coils',70),('hairstylist','hair_loc_petal',71),('hairstylist','hair_natural_trim',72),('hairstylist','hair_natural_updo',73),('hairstylist','hair_rod_set',74),('hairstylist','hair_twist_out',75),('hairstylist','hair_wash_go',76),('hairstylist','hair_bond_repair',77),('hairstylist','hair_deep_cond',78),('hairstylist','hair_hot_oil',79),('hairstylist','hair_hydration',80),('hairstylist','hair_protein',81),('hairstylist','hair_scalp',82),('hairstylist','hair_steam',83),('hairstylist','hair_shampoo_cut',84),
('barber','mg_beard_lineup',1),('barber','mg_beard_treatment',2),('barber','mg_haircut',3),('barber','mg_head_shave',4),('barber','mg_luxury_groom',5),('barber','mg_razor_shave',6),('barber','hair_beard_sculpt',7),('barber','hair_fade',8),('barber','hair_hot_towel_groom',9),('barber','hair_housecall_groom',10),('barber','hair_kids_cut',11),('barber','hair_razor_lineup',12),('barber','hair_shape_up',13),('barber','hair_taper',14),('barber','mg_exec_prep',15),('barber','mg_red_carpet',16),('barber','mg_wedding',17),('barber','mg_camera_ready',18),
('nail_technician','nl_classic_mani',1),('nail_technician','nl_dip_mani',2),('nail_technician','nl_gel_mani',3),('nail_technician','nl_mens_mani',4),('nail_technician','nl_natural_mani',5),('nail_technician','nl_russian_mani',6),('nail_technician','nl_structured_gel',7),('nail_technician','nl_callus',8),('nail_technician','nl_classic_pedi',9),('nail_technician','nl_detox_pedi',10),('nail_technician','nl_gel_pedi',11),('nail_technician','nl_luxury_pedi',12),('nail_technician','nl_mens_pedi',13),('nail_technician','nl_spa_pedi',14),('nail_technician','nl_acrylic_fill',15),('nail_technician','nl_acrylic_full',16),('nail_technician','nl_gelx_fill',17),('nail_technician','nl_gelx_full',18),('nail_technician','nl_hard_gel',19),('nail_technician','nl_hard_overlay',20),('nail_technician','nl_pink_white',21),('nail_technician','nl_sculpted',22),('nail_technician','nl_3d_art',23),('nail_technician','nl_cat_eye',24),('nail_technician','nl_chrome',25),('nail_technician','nl_freestyle_art',26),('nail_technician','nl_french',27),('nail_technician','nl_gems',28),
('makeup_artist','mk_dramatic',1),('makeup_artist','mk_full_coverage',2),('makeup_artist','mk_full_glam',3),('makeup_artist','mk_shimmer',4),('makeup_artist','mk_hd_camera',5),('makeup_artist','mk_luxury_glam',6),('makeup_artist','mk_sculpted',7),('makeup_artist','mk_brunch_glam',8),('makeup_artist','mk_daytime',9),('makeup_artist','mk_natural_beat',10),('makeup_artist','mk_no_makeup',11),('makeup_artist','mk_soft_glam',12),('makeup_artist','mk_work_ready',13),('makeup_artist','mk_bridal_trial',14),('makeup_artist','mk_bridesmaid',15),('makeup_artist','mk_mother_bride',16),('makeup_artist','mk_bridal_day',17),('makeup_artist','mk_birthday',18),('makeup_artist','mk_date_night',19),('makeup_artist','mk_gala',20),('makeup_artist','mk_girls_night',21),('makeup_artist','mk_graduation',22),('makeup_artist','mk_holiday',23),('makeup_artist','mk_prom',24),('makeup_artist','mk_wedding_guest',25),('makeup_artist','mk_photoshoot',26),('makeup_artist','mk_stage',27),('makeup_artist','mk_airbrush',28),('makeup_artist','mk_drag',29),('makeup_artist','mk_festival',30),
('lash_technician','ls_anime',1),('lash_technician','ls_classic',2),('lash_technician','ls_hybrid',3),('lash_technician','ls_mega_volume',4),('lash_technician','ls_volume',5),('lash_technician','ls_wet_set',6),('lash_technician','ls_wispy',7),('lash_technician','ls_fill_2wk',8),('lash_technician','ls_fill_3wk',9),('lash_technician','ls_correction',10),('lash_technician','ls_removal',11),('lash_technician','ls_mega_fill',12),('lash_technician','ls_bottom_tint',13),('lash_technician','ls_conditioning',14),('lash_technician','ls_lift',15),('lash_technician','ls_lift_tint',16),('lash_technician','ls_tint',17),
('brow_specialist','bw_cleanup',1),('brow_specialist','bw_thread',2),('brow_specialist','bw_trim',3),('brow_specialist','bw_tweeze',4),('brow_specialist','bw_wax',5),('brow_specialist','bw_fill_lesson',6),('brow_specialist','bw_lamination',7),('brow_specialist','bw_stain',8),('brow_specialist','bw_tint',9),('brow_specialist','bw_henna',10),('brow_specialist','bw_lam_tint',11),
('esthetician','sk_back',1),('esthetician','sk_deep_cleanse',2),('esthetician','sk_express',3),('esthetician','sk_glow',4),('esthetician','sk_hydration',5),('esthetician','sk_mini',6),('esthetician','sk_acne',7),('esthetician','sk_anti_aging',8),('esthetician','sk_beard',9),('esthetician','sk_brightening',10),('esthetician','sk_mens',11),('esthetician','sk_sensitive',12),('esthetician','sk_teen',13),('esthetician','mg_undereye',14),('esthetician','sk_acne_routine',15),('esthetician','sk_bridal_prep',16),('esthetician','sk_hyperpig',17),('esthetician','sk_mature',18),('esthetician','sk_product_audit',19),('esthetician','sk_routine_consult',20),('esthetician','sk_exfoliation',21),
('waxing_specialist','mg_ear_wax',1),('waxing_specialist','mg_nose_wax',2),('waxing_specialist','wx_brows',3),('waxing_specialist','wx_cheeks',4),('waxing_specialist','wx_chin',5),('waxing_specialist','wx_full_face',6),('waxing_specialist','wx_lip',7),('waxing_specialist','wx_sideburns',8),('waxing_specialist','wx_back',9),('waxing_specialist','wx_chest',10),('waxing_specialist','wx_full_arm',11),('waxing_specialist','wx_full_leg',12),('waxing_specialist','wx_half_arm',13),('waxing_specialist','wx_half_leg',14),('waxing_specialist','wx_stomach',15),('waxing_specialist','wx_underarms',16),('waxing_specialist','wx_bikini_full',17),('waxing_specialist','wx_bikini_line',18),('waxing_specialist','wx_brazilian',19),('waxing_specialist','wx_maint_brazilian',20),('waxing_specialist','wx_sugar_brazilian',21),('waxing_specialist','wx_sugar_brows',22),
('massage_therapist','ms_relaxation',1),('massage_therapist','ms_sports',2),('massage_therapist','ms_deep_tissue',3),
('spray_tan_specialist','st_bridal',1),('spray_tan_specialist','st_contour',2),('spray_tan_specialist','st_full_body',3),('spray_tan_specialist','st_rapid',4),('spray_tan_specialist','st_bronzing',5),('spray_tan_specialist','st_highlight',6),('spray_tan_specialist','st_decollete',7),('spray_tan_specialist','st_leg_makeup',8),('spray_tan_specialist','st_shimmer',9),
('personal_trainer','ft_private_training',1),('personal_trainer','ft_conditioning',2)
on conflict(service_id) do update set type_id=excluded.type_id,sort_order=excluded.sort_order;

-- 1. Launch registries, empty on purpose.
create table if not exists public.cs_service_launch(
  service_id text primary key references public.cs_provider_type_services(service_id), is_open boolean not null default false,
  opened_by text,opened_at timestamptz,note text,updated_at timestamptz not null default now());
create table if not exists public.cs_launch_territories(
  id uuid primary key default gen_random_uuid(),city text not null,state_code text not null,timezone text not null,
  center_lat double precision not null,center_lng double precision not null,radius_miles numeric not null default 25,
  is_open boolean not null default false,opened_by text,created_at timestamptz not null default now(),unique(city,state_code));
alter table public.cs_service_launch enable row level security; alter table public.cs_launch_territories enable row level security;

-- 2. Private chat, plus the columns a visit needs.
create table if not exists public.cs_visit_messages(
  id bigint generated always as identity primary key,booking_id uuid not null references public.cs_bookings(id) on delete cascade,
  sender_user_id uuid not null references public.cs_users(id),body text not null check(length(body) between 1 and 2000),read_at timestamptz,created_at timestamptz not null default now());
create index if not exists cs_visit_messages_booking on public.cs_visit_messages(booking_id,id);
alter table public.cs_visit_messages enable row level security;
alter table public.cs_bookings add column if not exists request_key text, add column if not exists quote_status text not null default 'fixed' check(quote_status in('fixed','needs_quote','quoted','accepted')), add column if not exists quote_note text, add column if not exists dispatch_radius_miles integer not null default 5;
create unique index if not exists cs_bookings_client_request_key on public.cs_bookings(client_id,request_key) where request_key is not null;
create unique index if not exists cs_booking_offers_once on public.cs_booking_offers(booking_id,stylist_id);
create unique index if not exists cs_provider_service_map_once on public.cs_provider_service_map(stylist_id,subcategory_id);
create unique index if not exists cs_ratings_once on public.cs_ratings(booking_id,rated_by);
create unique index if not exists cs_stylist_earnings_once on public.cs_stylist_earnings(booking_id) where booking_id is not null;
create unique index if not exists cs_proof_once on public.cs_proof_of_service(booking_id);
create unique index if not exists cs_stylists_user_once on public.cs_stylists(user_id);

-- 3. Browsers read their own rows and the catalog. Every write goes through a function below.
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname='public' and tablename like 'cs\_%' loop
    execute format('revoke all on public.%I from anon,authenticated',t); execute format('grant all on public.%I to service_role',t);
  end loop;
end $$;
grant select on public.cs_categories,public.cs_subcategories to anon,authenticated;
grant update(avatar_url,city,first_name,gender,last_name,phone,state) on public.cs_users to authenticated;
grant select on public.cs_users,public.cs_stylists,public.cs_bookings,public.cs_booking_payments,public.cs_ratings to authenticated;

-- 4. Only PRIVÉ sign-ups become PRIVÉ clients (every sign-up on the shared project used to).
create or replace function public.cs_handle_new_user() returns trigger language plpgsql security definer set search_path to 'public' as $function$
declare v_parts text[];
begin
  if coalesce(new.raw_user_meta_data->>'app','') not in ('prive','luxe','luxe_on_demand') then return new; end if;
  v_parts:=regexp_split_to_array(trim(coalesce(new.raw_user_meta_data->>'full_name','')), '\s+');
  insert into public.cs_users(auth_id,role,first_name,last_name,email)
  values(new.id,'client',coalesce(v_parts[1],''),case when array_length(v_parts,1)>1 then array_to_string(v_parts[2:array_length(v_parts,1)],' ') else '' end,new.email)
  on conflict(auth_id) do nothing;
  return new;
end; $function$;

-- 5. Helpers.
create or replace function private.cs_me() returns public.cs_users language sql stable security definer set search_path to 'pg_catalog','public' as $$ select * from public.cs_users where auth_id=auth.uid() and status='active' limit 1 $$;
create or replace function private.cs_my_stylist() returns public.cs_stylists language sql stable security definer set search_path to 'pg_catalog','public' as $$
  select s.* from public.cs_stylists s join public.cs_users u on u.id=s.user_id where u.auth_id=auth.uid() and u.role='stylist' and u.status='active' limit 1 $$;
create or replace function private.cs_is_operator() returns boolean language sql stable security definer set search_path to 'pg_catalog','public' as $$
  select exists(select 1 from public.cs_users where auth_id=auth.uid() and role='admin' and status='active') $$;
create or replace function private.cs_miles(a_lat double precision,a_lng double precision,b_lat double precision,b_lng double precision) returns numeric language sql immutable set search_path to 'pg_catalog' as $$
  select round((3958.7613*2*asin(sqrt(least(1,power(sin(radians(b_lat-a_lat)/2),2)+cos(radians(a_lat))*cos(radians(b_lat))*power(sin(radians(b_lng-a_lng)/2),2)))))::numeric,1) $$;
create or replace function private.cs_eta_minutes(p_miles numeric) returns integer language sql immutable set search_path to 'pg_catalog' as $$ select greatest(5,ceil(p_miles*1.3/24.0*60+5))::integer $$;
create or replace function private.cs_stylist_ready(s public.cs_stylists) returns boolean language sql stable set search_path to 'pg_catalog' as $$
  select coalesce(s.license_verified,false) and coalesce(s.id_verified,false) and coalesce(s.bg_check_passed,false) and coalesce(s.insurance_verified,false)
    and (s.license_expiry is null or s.license_expiry>=current_date) and nullif(trim(s.stripe_account_id),'') is not null
    and s.stripe_onboarding_complete and s.stripe_details_submitted and s.stripe_charges_enabled and s.stripe_payouts_enabled $$;

-- Can this professional take this visit, and how far away are they? NULL means no.
create or replace function private.cs_visit_distance(s public.cs_stylists,b public.cs_bookings) returns numeric
language plpgsql stable security definer set search_path to 'pg_catalog','public','private' as $$
declare m public.cs_provider_service_map%rowtype; v_miles numeric; v_local timestamp;
begin
  if not private.cs_stylist_ready(s) or s.user_id=b.client_id then return null; end if;
  if not exists(select 1 from public.cs_users where id=s.user_id and role='stylist' and status='active') then return null; end if;
  select * into m from public.cs_provider_service_map where stylist_id=s.id and subcategory_id=b.subcategory_id and approval_status='approved';
  if not found then return null; end if;
  if b.booking_type='on_demand' and not coalesce(s.on_duty,false) then return null; end if;
  if exists(select 1 from public.cs_bookings j where j.stylist_id=s.id and j.id<>b.id and
      ((b.booking_type='on_demand' and (j.status in('en_route','arrived','in_progress') or (j.status='accepted' and j.booking_type='on_demand')))
       or (j.status in('accepted','en_route','arrived','in_progress') and j.scheduled_at is not null and abs(extract(epoch from j.scheduled_at-coalesce(b.scheduled_at,now())))<7200))) then return null; end if;
  if b.scheduled_at is not null and exists(select 1 from public.cs_stylist_availability where stylist_id=s.id) then
    select b.scheduled_at at time zone t.timezone into v_local from public.cs_launch_territories t order by private.cs_miles(t.center_lat,t.center_lng,b.service_lat,b.service_lng) limit 1;
    if not exists(select 1 from public.cs_stylist_availability a where a.stylist_id=s.id and a.is_available and v_local::time between a.start_time and a.end_time
        and (a.specific_date=v_local::date or (a.specific_date is null and a.day_of_week=extract(dow from v_local)))) then return null; end if;
    if exists(select 1 from public.cs_stylist_availability a where a.stylist_id=s.id and not a.is_available and a.specific_date=v_local::date) then return null; end if;
  end if;
  if b.service_mode='mobile' then
    if s.service_mode not in('mobile','both') or not coalesce(m.mobile_offered,false) then return null; end if;
    if b.booking_type='on_demand' then
      if s.current_lat is null or s.last_location_at<now()-interval '10 minutes' then return null; end if;
      v_miles:=private.cs_miles(s.current_lat,s.current_lng,b.service_lat,b.service_lng);
    else v_miles:=private.cs_miles(coalesce(s.current_lat,s.studio_lat),coalesce(s.current_lng,s.studio_lng),b.service_lat,b.service_lng); end if;
    if v_miles is null or v_miles>least(coalesce(s.service_radius_miles,15),coalesce(m.travel_radius_miles,15)) then return null; end if;
  else
    if s.service_mode not in('in_studio','both') or coalesce(length(trim(s.studio_address)),0)<5 or s.studio_lat is null then return null; end if;
    v_miles:=private.cs_miles(s.studio_lat,s.studio_lng,b.service_lat,b.service_lng);
  end if;
  return v_miles;
end $$;

-- 6. Registry guard on every insert, whoever makes it.
create or replace function private.cs_service_launch_guard() returns trigger language plpgsql security definer set search_path to 'pg_catalog','public' as $$
begin
  if new.subcategory_id is null or not exists(select 1 from public.cs_service_launch where service_id=new.subcategory_id and is_open) then
    raise exception 'Booking is closed for this service. No visit was created.' using errcode='P0001'; end if;
  return new;
end $$;
drop trigger if exists cs_a_service_launch_guard on public.cs_bookings;
create trigger cs_a_service_launch_guard before insert on public.cs_bookings for each row execute function private.cs_service_launch_guard();

create or replace function public.cs_open_services() returns setof text language sql stable security definer set search_path to 'pg_catalog','public' as $$
  select l.service_id from public.cs_service_launch l join public.cs_subcategories c on c.id=l.service_id and c.is_active where l.is_open $$;

-- 7. Dispatch. On demand: closest first, 2 minutes each. Scheduled: closest first, 30 minutes each.
create or replace function private.cs_dispatch_one(p_booking_id uuid) returns jsonb
language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare b public.cs_bookings%rowtype; c record; v_radius integer; v_offer uuid; v_secs integer;
begin
  select * into b from public.cs_bookings where id=p_booking_id for update;
  if not found or b.stylist_id is not null or b.status<>'requested' then return jsonb_build_object('result','not_dispatchable'); end if;
  if exists(select 1 from public.cs_booking_offers where booking_id=b.id and status='pending' and expires_at>now()) then return jsonb_build_object('result','active_offer_exists'); end if;
  v_secs:=case when b.booking_type='on_demand' then 120 else 1800 end;
  select x.* into c from (select s.id stylist_id,s.user_id,s.rating,private.cs_visit_distance(s,b) miles from public.cs_stylists s
     where not exists(select 1 from public.cs_booking_offers o where o.booking_id=b.id and o.stylist_id=s.id)
       and not exists(select 1 from public.cs_booking_offers o where o.stylist_id=s.id and o.status='pending' and o.expires_at>now())) x
   where x.miles is not null and x.miles<=50 order by x.miles,x.rating desc nulls last limit 1;
  if c.stylist_id is null then return jsonb_build_object('result','no_professional_available'); end if;
  v_radius:=greatest(5,ceil(c.miles)::integer);
  insert into public.cs_booking_offers(booking_id,stylist_id,status,distance_miles,eta_minutes,offered_at,expires_at)
  values(b.id,c.stylist_id,'pending',c.miles,case when b.service_mode='mobile' then private.cs_eta_minutes(c.miles) end,now(),now()+make_interval(secs=>v_secs)) on conflict do nothing returning id into v_offer;
  if v_offer is null then return jsonb_build_object('result','already_asked'); end if;
  update public.cs_bookings set dispatch_radius_miles=greatest(dispatch_radius_miles,v_radius),updated_at=now() where id=b.id;
  insert into public.cs_booking_events(booking_id,event_type,metadata) values(b.id,'offer_sent',jsonb_build_object('offer_id',v_offer,'miles',c.miles,'seconds',v_secs));
  insert into public.cs_notifications(user_id,type,title,body,data) select c.user_id,'visit_offer','New visit request',s.name||' · '||c.miles||' miles',jsonb_build_object('offer_id',v_offer,'booking_id',b.id) from public.cs_subcategories s where s.id=b.subcategory_id;
  return jsonb_build_object('result','offer_sent','offer_id',v_offer,'seconds',v_secs);
end $$;
create or replace function private.cs_dispatch_tick() returns jsonb language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare r record; v_expired integer; v_n integer:=0;
begin
  update public.cs_booking_offers set status='expired',responded_at=now() where status='pending' and expires_at<=now(); get diagnostics v_expired=row_count;
  update public.cs_stylists set on_duty=false,current_lat=null,current_lng=null,updated_at=now() where on_duty and service_mode='mobile' and last_location_at<now()-interval '10 minutes';
  for r in select id from public.cs_bookings where status='requested' and stylist_id is null order by coalesce(scheduled_at,created_at) limit 100 loop perform private.cs_dispatch_one(r.id); v_n:=v_n+1; end loop;
  return jsonb_build_object('expired',v_expired,'processed',v_n);
end $$;

-- An expired license cannot go online.
create or replace function private.cs_on_duty_guard() returns trigger language plpgsql set search_path to 'pg_catalog' as $$
begin if new.on_duty and not coalesce(old.on_duty,false) and new.license_expiry<current_date then raise exception 'Your license on file has expired. Send concierge the renewed license before going online.'; end if; return new; end $$;
drop trigger if exists cs_on_duty_guard on public.cs_stylists;
create trigger cs_on_duty_guard before update of on_duty on public.cs_stylists for each row execute function private.cs_on_duty_guard();

-- 8. Request a visit by service ID. Names repeat across categories, so names are never used.
create or replace function public.cs_request_visit(p_service_id text,p_mode text,p_address text,p_city text,p_state text,p_lat double precision,p_lng double precision,
  p_expected_price numeric,p_request_key text,p_scheduled_local timestamp default null,p_group_size integer default 1,p_notes text default null,p_allergies text default null,p_guardian_name text default null,p_consent boolean default false)
returns public.cs_bookings language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare me public.cs_users:=private.cs_me(); s public.cs_subcategories%rowtype; t public.cs_launch_territories%rowtype; b public.cs_bookings%rowtype; v_at timestamptz; v_price numeric; v_group integer:=greatest(1,coalesce(p_group_size,1)); v_minor boolean;
begin
  if me.id is null or me.role<>'client' then raise exception 'Active PRIVÉ client account required' using errcode='42501'; end if;
  if coalesce(length(p_request_key),0) not between 16 and 100 then raise exception 'A request key is required'; end if;
  perform pg_advisory_xact_lock(hashtextextended('cs_request:'||me.id::text,0));
  select * into b from public.cs_bookings where client_id=me.id and request_key=p_request_key; if found then return b; end if;
  select * into s from public.cs_subcategories where id=p_service_id and is_active;
  if not found or not exists(select 1 from public.cs_service_launch where service_id=p_service_id and is_open) then raise exception 'Booking is closed for this service. No visit was created.' using errcode='P0001'; end if;
  v_minor:=s.category_id='kids_teens' or s.name ~* '\m(kid|kids|teen|child|children|prom)';
  if p_mode not in('mobile','in_studio') or (p_mode='mobile' and not coalesce(s.mobile_available,false)) or (p_mode='in_studio' and not coalesce(s.in_studio_available,false)) then raise exception 'This service is not offered that way.'; end if;
  v_price:=case when s.price_model='custom_quote' then null else s.base_price+case when p_mode='mobile' then coalesce(s.mobile_fee,0) else 0 end end;
  if p_expected_price is distinct from v_price then raise exception 'The price for this service changed. Review the new price and try again.' using errcode='P0001'; end if;
  if p_mode='mobile' and coalesce(trim(p_address),'') !~ '[0-9]+.*[A-Za-z]' then raise exception 'Enter the street number and street name.'; end if;
  if p_lat is null or p_lng is null or p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'Set your location on the map so the closest professional can be found.'; end if;
  select * into t from public.cs_launch_territories where is_open and lower(city)=lower(trim(p_city)) and upper(state_code)=upper(trim(p_state));
  if not found or private.cs_miles(t.center_lat,t.center_lng,p_lat,p_lng)>t.radius_miles then raise exception 'PRIVÉ does not serve this location yet. No visit was created.' using errcode='P0001'; end if;
  if v_group>30 then raise exception 'Groups over 30 need concierge planning.'; end if;
  if v_group>1 and p_scheduled_local is null then raise exception 'Group visits must be scheduled.'; end if;
  if v_minor and coalesce(length(trim(p_guardian_name)),0)<3 then raise exception 'A parent or guardian must be named for this service.'; end if;
  if s.regulated then
    if not p_consent then raise exception 'Consent is required for this service.'; end if;
    if not exists(select 1 from public.cs_regulated_intake where client_id=me.id and service_requested=s.id and status in('approved','matched') and medical_director_approved and state_law_compliant and pre_screening_completed and waiver_signed) then
      raise exception 'This service needs an approved consultation before booking. No visit was created.' using errcode='P0001'; end if;
  end if;
  if p_scheduled_local is not null then v_at:=p_scheduled_local at time zone t.timezone;
    if v_at<now()+interval '30 minutes' then raise exception 'Choose a time at least 30 minutes from now.'; end if;
    if v_at>now()+interval '365 days' then raise exception 'Choose a time within the next year.'; end if;
  elsif exists(select 1 from public.cs_bookings where client_id=me.id and booking_type='on_demand' and status in('requested','matched','accepted','en_route','arrived','in_progress')) then raise exception 'You already have a visit in progress. Open it from Visits.' using errcode='P0001'; end if;
  insert into public.cs_bookings(client_id,category_id,subcategory_id,status,service_mode,service_address,service_lat,service_lng,estimated_price,booking_type,scheduled_at,client_notes,is_group_booking,group_size,request_key,quote_status)
  values(me.id,s.category_id,s.id,'requested',p_mode,case when p_mode='mobile' then trim(p_address) end,p_lat,p_lng,v_price*v_group,case when v_at is null then 'on_demand' else 'scheduled' end,v_at,left(p_notes,1000),v_group>1,v_group,p_request_key,
    case when v_price is null or v_group>1 then 'needs_quote' else 'fixed' end) returning * into b;
  insert into public.cs_customer_intake(booking_id,client_id,allergies_sensitivities,special_instructions,guardian_consent,guardian_name)
  values(b.id,me.id,left(nullif(trim(p_allergies),''),500),left(nullif(trim(p_notes),''),1000),case when v_minor then true end,left(nullif(trim(p_guardian_name),''),120));
  if private.cs_dispatch_one(b.id)->>'result'='no_professional_available' then raise exception 'No verified professional is available for this visit right now. No visit was created.' using errcode='P0001'; end if;
  insert into public.cs_booking_events(booking_id,event_type,actor_id) values(b.id,'visit_requested',me.id);
  select * into b from public.cs_bookings where id=b.id; return b;
end $$;

-- 9. Professional side.
create or replace function public.cs_my_offers() returns table(offer_id uuid,booking_id uuid,service_name text,category_name text,service_mode text,area text,price numeric,needs_quote boolean,group_size integer,distance_miles numeric,eta_minutes integer,scheduled_at timestamptz,seconds_left integer)
language sql stable security definer set search_path to 'pg_catalog','public','private' as $$
  -- The exact address stays hidden until the visit is accepted.
  select o.id,b.id,s.name,c.name,b.service_mode,(select t.city||', '||t.state_code from public.cs_launch_territories t order by private.cs_miles(t.center_lat,t.center_lng,b.service_lat,b.service_lng) limit 1),
    b.estimated_price,b.quote_status='needs_quote',b.group_size,o.distance_miles,o.eta_minutes,b.scheduled_at,greatest(0,ceil(extract(epoch from o.expires_at-now())))::integer
  from public.cs_booking_offers o join public.cs_bookings b on b.id=o.booking_id join public.cs_subcategories s on s.id=b.subcategory_id join public.cs_categories c on c.id=b.category_id
  where o.stylist_id=(private.cs_my_stylist()).id and o.status='pending' and o.expires_at>now() and b.status='requested' order by o.expires_at $$;
create or replace function public.cs_accept_offer(p_offer_id uuid) returns public.cs_bookings language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare st public.cs_stylists:=private.cs_my_stylist(); o public.cs_booking_offers%rowtype; b public.cs_bookings%rowtype;
begin
  if st.id is null then raise exception 'Active professional account required' using errcode='42501'; end if;
  select b0.* into b from public.cs_bookings b0 join public.cs_booking_offers o0 on o0.booking_id=b0.id where o0.id=p_offer_id and o0.stylist_id=st.id for update of b0;
  select * into o from public.cs_booking_offers where id=p_offer_id and stylist_id=st.id and status='pending' and expires_at>now() for update;
  if not found or b.id is null or b.status<>'requested' or b.stylist_id is not null then raise exception 'This visit is no longer available.' using errcode='P0001'; end if;
  if private.cs_visit_distance(st,b) is null then raise exception 'You are not currently eligible for this visit.' using errcode='42501'; end if;
  update public.cs_booking_offers set status=case when id=o.id then 'accepted' else 'withdrawn' end,responded_at=now() where booking_id=b.id and status='pending';
  update public.cs_bookings set stylist_id=st.id,status='accepted',matched_at=now(),accepted_at=now(),distance_miles=o.distance_miles,updated_at=now() where id=b.id returning * into b;
  insert into public.cs_booking_events(booking_id,event_type,actor_id) values(b.id,'offer_accepted',st.user_id);
  return b;
end $$;
create or replace function public.cs_decline_offer(p_offer_id uuid) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare v_booking uuid;
begin
  update public.cs_booking_offers set status='declined',responded_at=now() where id=p_offer_id and status='pending' and stylist_id=(private.cs_my_stylist()).id returning booking_id into v_booking;
  if v_booking is null then raise exception 'This visit is no longer available.'; end if;
  perform private.cs_dispatch_one(v_booking); return true;
end $$;
create or replace function public.cs_release_visit(p_booking_id uuid,p_reason text) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare st public.cs_stylists:=private.cs_my_stylist();
begin
  update public.cs_bookings set stylist_id=null,status='requested',accepted_at=null,en_route_at=null,matched_at=null,quote_status=case when quote_status in('quoted','accepted') then 'needs_quote' else quote_status end,updated_at=now()
   where id=p_booking_id and stylist_id=st.id and status in('accepted','en_route');
  if not found then raise exception 'This visit cannot be released now.'; end if;
  insert into public.cs_booking_events(booking_id,event_type,actor_id,metadata) values(p_booking_id,'visit_released',st.user_id,jsonb_build_object('reason',left(p_reason,300)));
  perform private.cs_dispatch_one(p_booking_id); return true;
end $$;
create or replace function public.cs_send_quote(p_booking_id uuid,p_amount numeric,p_note text default null) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if p_amount is null or p_amount<=0 or p_amount>50000 then raise exception 'Enter a valid quote.'; end if;
  update public.cs_bookings set estimated_price=round(p_amount,2),quote_status='quoted',quote_note=left(p_note,500),updated_at=now() where id=p_booking_id and stylist_id=(private.cs_my_stylist()).id and status='accepted' and quote_status in('needs_quote','quoted');
  if not found then raise exception 'This visit does not need a quote.'; end if;
  insert into public.cs_booking_events(booking_id,event_type,metadata) values(p_booking_id,'quote_sent',jsonb_build_object('amount',round(p_amount,2)));
  insert into public.cs_notifications(user_id,type,title,body,data) select client_id,'quote','Your quote is ready','$'||to_char(round(p_amount,2),'FM999999990.00'),jsonb_build_object('booking_id',id) from public.cs_bookings where id=p_booking_id;
  return true;
end $$;
create or replace function public.cs_accept_quote(p_booking_id uuid,p_amount numeric) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
begin
  update public.cs_bookings set quote_status='accepted',updated_at=now() where id=p_booking_id and client_id=(private.cs_me()).id and quote_status='quoted' and estimated_price=p_amount and status='accepted';
  if not found then raise exception 'This quote changed. Review the latest one.' using errcode='P0001'; end if;
  insert into public.cs_booking_events(booking_id,event_type,actor_id,metadata) values(p_booking_id,'quote_accepted',(private.cs_me()).id,jsonb_build_object('amount',p_amount)); return true;
end $$;
create or replace function public.cs_submit_proof(p_booking_id uuid,p_notes text) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare st public.cs_stylists:=private.cs_my_stylist();
begin
  if length(trim(coalesce(p_notes,'')))<5 then raise exception 'Describe what you completed.'; end if;
  if not exists(select 1 from public.cs_bookings where id=p_booking_id and stylist_id=st.id and status='in_progress') then raise exception 'Active visit required' using errcode='42501'; end if;
  insert into public.cs_proof_of_service(booking_id,stylist_id,notes,status,submitted_at) values(p_booking_id,st.id,left(trim(p_notes),2000),'submitted',now()) on conflict(booking_id) do update set notes=excluded.notes,submitted_at=now();
  return true;
end $$;
create or replace function public.cs_advance_visit(p_booking_id uuid,p_status text) returns public.cs_bookings language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare st public.cs_stylists:=private.cs_my_stylist(); b public.cs_bookings%rowtype;
begin
  select * into b from public.cs_bookings where id=p_booking_id and stylist_id=st.id for update;
  if not found then raise exception 'Assigned visit not found' using errcode='42501'; end if;
  if not ((b.status='accepted' and p_status=case when b.service_mode='mobile' then 'en_route' else 'arrived' end) or (b.status='en_route' and p_status='arrived') or (b.status='arrived' and p_status='in_progress') or (b.status='in_progress' and p_status='completed')) then raise exception 'That is not the next step for this visit.'; end if;
  if b.status='accepted' then
    if b.quote_status not in('fixed','accepted') then raise exception 'The client has not accepted the quote yet.'; end if;
    if not exists(select 1 from public.cs_booking_payments where booking_id=b.id and stylist_id=st.id and status='authorized' and amount_cents>=round(b.estimated_price*100)) then raise exception 'Client payment authorization is required first.'; end if;
  end if;
  if p_status='completed' and not exists(select 1 from public.cs_proof_of_service where booking_id=b.id) then raise exception 'Record what you completed before finishing the visit.'; end if;
  update public.cs_bookings set status=p_status,en_route_at=case when p_status='en_route' then now() else en_route_at end,arrived_at=case when p_status='arrived' then now() else arrived_at end,started_at=case when p_status='in_progress' then now() else started_at end,
    completed_at=case when p_status='completed' then now() else completed_at end,final_price=case when p_status='completed' then estimated_price else final_price end,updated_at=now() where id=b.id returning * into b;
  if p_status='completed' then update public.cs_stylists set total_bookings=coalesce(total_bookings,0)+1 where id=st.id; end if;
  return b;
end $$;

-- 10. Status changes: one event, one notice; open offers close when a visit is canceled.
create or replace function private.cs_visit_status_changed() returns trigger language plpgsql security definer set search_path to 'pg_catalog','public' as $$
declare v_title text:=case new.status when 'accepted' then 'Your professional is confirmed' when 'en_route' then 'Your professional is on the way' when 'arrived' then case when new.service_mode='mobile' then 'Your professional has arrived' else 'You are checked in' end when 'in_progress' then 'Your visit has started' when 'completed' then 'Your visit is complete' when 'canceled' then 'Your visit was canceled' when 'requested' then 'Finding you another professional' end;
begin
  if new.status is not distinct from old.status then return new; end if;
  insert into public.cs_booking_events(booking_id,event_type,metadata) values(new.id,'status_'||new.status,jsonb_build_object('from',old.status));
  insert into public.cs_notifications(user_id,type,title,data) values(new.client_id,'visit_status',v_title,jsonb_build_object('booking_id',new.id,'status',new.status));
  if new.status='canceled' then
    update public.cs_booking_offers set status='withdrawn',responded_at=now() where booking_id=new.id and status='pending';
    if old.stylist_id is not null then insert into public.cs_notifications(user_id,type,title,data) select user_id,'visit_status','A visit was canceled',jsonb_build_object('booking_id',new.id) from public.cs_stylists where id=old.stylist_id; end if;
  end if;
  return new;
end $$;
drop trigger if exists cs_visit_status_changed on public.cs_bookings;
create trigger cs_visit_status_changed after update of status on public.cs_bookings for each row execute function private.cs_visit_status_changed();

-- 11. Itemized earnings, written once per visit however many times the payment event arrives.
create or replace function private.cs_payment_to_earnings() returns trigger language plpgsql security definer set search_path to 'pg_catalog','public' as $$
begin
  if new.status in('captured','released') then
    insert into public.cs_stylist_earnings(stylist_id,booking_id,gross_amount,platform_fee,net_amount,payout_status) values(new.stylist_id,new.booking_id,new.amount_cents/100.0,new.platform_fee_cents/100.0,new.stylist_payout_cents/100.0,case new.status when 'released' then 'paid' else 'pending' end)
    on conflict(booking_id) where booking_id is not null do update set payout_status=excluded.payout_status;
  elsif new.status in('refunded','disputed') then update public.cs_stylist_earnings set payout_status='failed' where booking_id=new.booking_id; end if;
  return new;
end $$;
drop trigger if exists cs_payment_to_earnings on public.cs_booking_payments;
create trigger cs_payment_to_earnings after insert or update of status on public.cs_booking_payments for each row execute function private.cs_payment_to_earnings();
create or replace function private.cs_rating_rollup() returns trigger language plpgsql security definer set search_path to 'pg_catalog','public' as $$
begin update public.cs_stylists s set rating=(select round(avg(r.rating),2) from public.cs_ratings r where r.rated_user=s.user_id) where s.user_id=new.rated_user; return new; end $$;
drop trigger if exists cs_rating_rollup on public.cs_ratings;
create trigger cs_rating_rollup after insert on public.cs_ratings for each row execute function private.cs_rating_rollup();

-- 12. Visit view for both sides, chat, support.
create or replace function private.cs_visit_role(p_booking_id uuid) returns text language sql stable security definer set search_path to 'pg_catalog','public','private' as $$
  select case when b.client_id=(private.cs_me()).id then 'client' when b.stylist_id is not null and b.stylist_id=(private.cs_my_stylist()).id then 'professional' end from public.cs_bookings b where b.id=p_booking_id $$;
create or replace function public.cs_visit_live(p_booking_id uuid) returns jsonb language plpgsql stable security definer set search_path to 'pg_catalog','public','private' as $$
declare r text:=private.cs_visit_role(p_booking_id); b public.cs_bookings%rowtype; st public.cs_stylists%rowtype; u public.cs_users%rowtype; v_fresh boolean; v jsonb;
begin
  if r is null then raise exception 'Visit not found' using errcode='42501'; end if;
  select * into b from public.cs_bookings where id=p_booking_id; select * into st from public.cs_stylists where id=b.stylist_id;
  v:=jsonb_build_object('id',b.id,'role',r,'status',b.status,'mode',b.service_mode,'service',(select name from public.cs_subcategories where id=b.subcategory_id),'category',(select name from public.cs_categories where id=b.category_id),
    'price',b.estimated_price,'quote_status',b.quote_status,'quote_note',b.quote_note,'group_size',b.group_size,'scheduled_at',b.scheduled_at,'created_at',b.created_at,'payment',(select status from public.cs_booking_payments where booking_id=b.id),
    'searching',b.stylist_id is null and b.status='requested','asked',(select count(*) from public.cs_booking_offers where booking_id=b.id),'rated',exists(select 1 from public.cs_ratings where booking_id=b.id and rated_by=(private.cs_me()).id));
  if r='client' then
    v:=v||jsonb_build_object('address',b.service_address,'lat',b.service_lat,'lng',b.service_lng);
    if st.id is not null then
      v_fresh:=b.service_mode='mobile' and b.status='en_route' and st.last_location_at>=now()-interval '5 minutes'; -- location is shared only while they travel to you
      v:=v||jsonb_build_object('professional',jsonb_build_object('name',coalesce(st.display_name,'Your professional'),'rating',nullif(st.rating,0),'visits',st.total_bookings,'studio',case when b.service_mode='in_studio' then jsonb_build_object('name',st.studio_name,'address',st.studio_address,'lat',st.studio_lat,'lng',st.studio_lng) end),
        'position',case when v_fresh then jsonb_build_object('lat',st.current_lat,'lng',st.current_lng,'updated_at',st.last_location_at) end,
        'eta_minutes',case when v_fresh then private.cs_eta_minutes(private.cs_miles(st.current_lat,st.current_lng,b.service_lat,b.service_lng)) end);
    end if;
  else
    select * into u from public.cs_users where id=b.client_id;
    v:=v||jsonb_build_object('client',u.first_name||coalesce(' '||nullif(left(u.last_name,1),'')||'.',''));
    if b.status in('accepted','en_route','arrived','in_progress') then v:=v||jsonb_build_object('address',b.service_address,'lat',case when b.service_mode='mobile' then b.service_lat end,'lng',case when b.service_mode='mobile' then b.service_lng end,'notes',b.client_notes,'allergies',(select allergies_sensitivities from public.cs_customer_intake where booking_id=b.id limit 1)); end if;
  end if;
  return v;
end $$;
create or replace function public.cs_send_message(p_booking_id uuid,p_body text) returns bigint language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare v bigint; b public.cs_bookings%rowtype;
begin
  if private.cs_visit_role(p_booking_id) is null then raise exception 'Visit not found' using errcode='42501'; end if;
  select * into b from public.cs_bookings where id=p_booking_id; if b.stylist_id is null or b.status not in('accepted','en_route','arrived','in_progress') then raise exception 'Chat opens once a professional is confirmed.'; end if;
  insert into public.cs_visit_messages(booking_id,sender_user_id,body) values(p_booking_id,(private.cs_me()).id,trim(p_body)) returning id into v; return v;
end $$;
create or replace function public.cs_read_messages(p_booking_id uuid) returns table(id bigint,mine boolean,body text,created_at timestamptz) language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare v_me uuid:=(private.cs_me()).id;
begin
  if private.cs_visit_role(p_booking_id) is null then raise exception 'Visit not found' using errcode='42501'; end if;
  update public.cs_visit_messages m set read_at=now() where m.booking_id=p_booking_id and m.sender_user_id<>v_me and m.read_at is null;
  return query select m.id,m.sender_user_id=v_me,m.body,m.created_at from public.cs_visit_messages m where m.booking_id=p_booking_id order by m.id;
end $$;
create or replace function public.cs_ask_concierge(p_booking_id uuid,p_reason text,p_details text) returns uuid language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare v uuid; b public.cs_bookings%rowtype; r text:=private.cs_visit_role(p_booking_id); v_pro uuid;
begin
  if r is null then raise exception 'Visit not found' using errcode='42501'; end if;
  select * into b from public.cs_bookings where id=p_booking_id; select user_id into v_pro from public.cs_stylists where id=b.stylist_id;
  if v_pro is null then raise exception 'A professional has not been assigned yet.'; end if;
  insert into public.cs_disputes(booking_id,filed_by,against,reason,description) values(b.id,(private.cs_me()).id,case when r='client' then v_pro else b.client_id end,left(p_reason,120),left(p_details,2000)) returning id into v; return v;
end $$;

-- 13. Professional application and concierge review. An application is never an approval.
create or replace function public.cs_apply_professional(p_display_name text,p_phone text,p_bio text,p_mode text,p_studio_name text,p_studio_address text,p_years integer,p_license_type text,p_license_state text,p_portfolio text[],p_service_ids text[],p_agree boolean) returns uuid
language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare me public.cs_users:=private.cs_me(); v uuid;
begin
  if me.id is null then raise exception 'Sign in first' using errcode='42501'; end if;
  if not coalesce(p_agree,false) then raise exception 'Agree to the background check to apply.'; end if;
  if length(trim(coalesce(p_display_name,'')))<2 or p_mode not in('mobile','in_studio','both') then raise exception 'Complete your name and how you work.'; end if;
  if length(regexp_replace(coalesce(p_phone,''),'\D','','g')) not between 10 and 15 then raise exception 'Enter a phone number.'; end if;
  if p_mode in('in_studio','both') and length(trim(coalesce(p_studio_address,'')))<5 then raise exception 'Enter your studio address.'; end if;
  if coalesce(cardinality(p_service_ids),0) not between 1 and 100 or exists(select 1 from unnest(p_service_ids) x where not exists(select 1 from public.cs_provider_type_services t join public.cs_subcategories c on c.id=t.service_id and c.is_active where t.service_id=x)) then raise exception 'Choose between 1 and 100 services.'; end if;
  if exists(select 1 from unnest(coalesce(p_portfolio,'{}')) x where x !~ '^https://') then raise exception 'Portfolio links must start with https://'; end if;
  if exists(select 1 from public.cs_stylists where user_id=me.id and onboarding_step='approved') then raise exception 'You are already approved. Ask concierge to change your details.'; end if;
  update public.cs_users set phone=trim(p_phone),updated_at=now() where id=me.id;
  insert into public.cs_stylists(user_id,display_name,bio,service_mode,studio_name,studio_address,years_experience,license_type,license_state,portfolio_urls,onboarding_step,on_duty)
  values(me.id,left(trim(p_display_name),80),left(p_bio,600),p_mode,left(p_studio_name,120),left(p_studio_address,240),greatest(0,least(coalesce(p_years,0),70)),left(p_license_type,80),upper(left(p_license_state,2)),p_portfolio,'applied',false)
  on conflict(user_id) do update set display_name=excluded.display_name,bio=excluded.bio,service_mode=excluded.service_mode,studio_name=excluded.studio_name,studio_address=excluded.studio_address,years_experience=excluded.years_experience,license_type=excluded.license_type,license_state=excluded.license_state,portfolio_urls=excluded.portfolio_urls,updated_at=now() returning id into v;
  delete from public.cs_provider_service_map where stylist_id=v and approval_status='pending';
  insert into public.cs_provider_service_map(stylist_id,category_id,subcategory_id,mobile_offered,approval_status) select v,s.category_id,s.id,p_mode<>'in_studio','pending' from public.cs_subcategories s where s.id=any(p_service_ids) on conflict(stylist_id,subcategory_id) do nothing;
  return v;
end $$;
create or replace function public.cs_my_professional() returns jsonb language sql stable security definer set search_path to 'pg_catalog','public','private' as $$
  select jsonb_build_object('role',u.role,'name',coalesce(s.display_name,u.first_name),'step',s.onboarding_step,'on_duty',s.on_duty,'mode',s.service_mode,'rating',nullif(s.rating,0),'visits',s.total_bookings,'ready',private.cs_stylist_ready(s),
    'checks',jsonb_build_object('License',s.license_verified and (s.license_expiry is null or s.license_expiry>=current_date),'Identity',s.id_verified,'Background check',s.bg_check_passed,'Insurance',s.insurance_verified,'Payout account',s.stripe_payouts_enabled),
    'services',(select coalesce(jsonb_agg(jsonb_build_object('id',m.subcategory_id,'name',c.name,'status',m.approval_status) order by c.name),'[]') from public.cs_provider_service_map m join public.cs_subcategories c on c.id=m.subcategory_id where m.stylist_id=s.id),
    'earnings',(select jsonb_build_object('paid',coalesce(sum(net_amount) filter(where payout_status='paid'),0),'pending',coalesce(sum(net_amount) filter(where payout_status in('pending','processing')),0)) from public.cs_stylist_earnings where stylist_id=s.id),
    'visits_list',(select coalesce(jsonb_agg(jsonb_build_object('id',b.id,'status',b.status,'service',c.name,'scheduled_at',b.scheduled_at,'price',b.estimated_price,'mode',b.service_mode) order by b.created_at desc),'[]') from (select * from public.cs_bookings where stylist_id=s.id order by created_at desc limit 50) b join public.cs_subcategories c on c.id=b.subcategory_id))
  from public.cs_users u left join public.cs_stylists s on s.user_id=u.id where u.auth_id=auth.uid() $$;
create or replace function public.cs_set_hours(p_hours jsonb) returns integer language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare v uuid:=(private.cs_my_stylist()).id; n integer;
begin
  if v is null then raise exception 'Active professional account required' using errcode='42501'; end if;
  delete from public.cs_stylist_availability where stylist_id=v and specific_date is null;
  insert into public.cs_stylist_availability(stylist_id,day_of_week,start_time,end_time,is_available) select v,(h->>'day')::integer,(h->>'from')::time,(h->>'to')::time,true from jsonb_array_elements(p_hours) h where (h->>'to')::time>(h->>'from')::time;
  get diagnostics n=row_count; return n;
end $$;
create or replace function public.cs_ops_review_professional(p_stylist_id uuid,p_license boolean,p_license_expiry date,p_identity boolean,p_background boolean,p_insurance boolean,p_approve_services text[],p_decision text) returns boolean
language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare s public.cs_stylists%rowtype;
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  if p_decision not in('review','approve','reject') then raise exception 'Choose a decision'; end if;
  if p_decision='approve' and not (p_license and p_identity and p_background and p_insurance and p_license_expiry>=current_date) then raise exception 'Every check must pass, with a current license date, before approval.'; end if;
  update public.cs_stylists set license_verified=p_license,license_expiry=p_license_expiry,id_verified=p_identity,bg_check_passed=p_background,insurance_verified=p_insurance,onboarding_step=case p_decision when 'approve' then 'approved' when 'reject' then 'rejected' else 'in_review' end,on_duty=case when p_decision='approve' then on_duty else false end,updated_at=now() where id=p_stylist_id returning * into s;
  if not found then raise exception 'Professional not found'; end if;
  update public.cs_users set role=case when p_decision='approve' then 'stylist' else 'client' end where id=s.user_id and role<>'admin';
  if p_decision='approve' then update public.cs_provider_service_map set approval_status=case when subcategory_id=any(p_approve_services) then 'approved' else approval_status end where stylist_id=s.id;
  else update public.cs_provider_service_map set approval_status='suspended' where stylist_id=s.id and approval_status='approved'; end if;
  return true;
end $$;
create or replace function public.cs_ops_live_board() returns jsonb language plpgsql stable security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  return jsonb_build_object('generated_at',now(),
    'counts',jsonb_build_object('clients',(select count(*) from public.cs_users where role='client' and status='active'),'professionals',(select count(*) from public.cs_stylists where onboarding_step='approved'),'professionals_ready',(select count(*) from public.cs_stylists s where private.cs_stylist_ready(s)),
      'professionals_online',(select count(*) from public.cs_stylists where on_duty),'applications_waiting',(select count(*) from public.cs_stylists where onboarding_step in('applied','in_review')),'visits_open',(select count(*) from public.cs_bookings where status in('requested','matched','accepted','en_route','arrived','in_progress')),
      'visits_searching',(select count(*) from public.cs_bookings where status='requested' and stylist_id is null),'support_open',(select count(*) from public.cs_disputes where status in('open','under_review')),'services_open',(select count(*) from public.cs_service_launch where is_open),'services_total',(select count(*) from public.cs_provider_type_services t join public.cs_subcategories c on c.id=t.service_id and c.is_active)),
    'visits',(select coalesce(jsonb_agg(to_jsonb(x) order by x.created_at desc),'[]') from (select b.id,c.name service,b.status,b.service_mode mode,b.service_lat lat,b.service_lng lng,b.scheduled_at,b.created_at,u.first_name||coalesce(' '||nullif(left(u.last_name,1),'')||'.','') client,s.display_name professional,(select count(*) from public.cs_booking_offers o where o.booking_id=b.id) asked
      from public.cs_bookings b join public.cs_subcategories c on c.id=b.subcategory_id join public.cs_users u on u.id=b.client_id left join public.cs_stylists s on s.id=b.stylist_id order by b.created_at desc limit 100) x),
    'professionals',(select coalesce(jsonb_agg(to_jsonb(y) order by y.on_duty desc,y.name),'[]') from (select s.id,s.display_name name,s.onboarding_step step,s.on_duty,private.cs_stylist_ready(s) ready,s.service_mode mode,s.current_lat lat,s.current_lng lng,s.license_type,s.license_state,s.license_expiry,s.license_verified,s.id_verified,s.bg_check_passed,s.insurance_verified,s.portfolio_urls,
      (select coalesce(jsonb_agg(jsonb_build_object('id',m.subcategory_id,'name',c.name,'status',m.approval_status)),'[]') from public.cs_provider_service_map m join public.cs_subcategories c on c.id=m.subcategory_id where m.stylist_id=s.id) services from public.cs_stylists s) y),
    'support',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'reason',reason,'status',status,'created_at',created_at)),'[]') from public.cs_disputes where status in('open','under_review')));
end $$;

-- 13b. Joining with an existing login, admin access, and opening services and cities.
create table if not exists private.cs_admin_emails(email text primary key check(email=lower(email)),added_at timestamptz not null default now());
revoke all on private.cs_admin_emails from public,anon,authenticated;
create or replace function public.cs_join(p_full_name text default null) returns uuid language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare u public.cs_users%rowtype; a auth.users%rowtype; v_name text; v_admin boolean;
begin
  select * into a from auth.users where id=auth.uid(); if not found or a.email is null then raise exception 'Sign in first' using errcode='42501'; end if;
  v_admin:=a.email_confirmed_at is not null and exists(select 1 from private.cs_admin_emails where email=lower(a.email));
  select * into u from public.cs_users where auth_id=a.id;
  if not found then
    v_name:=left(trim(coalesce(nullif(trim(p_full_name),''),a.raw_user_meta_data->>'full_name','')),120);
    insert into public.cs_users(auth_id,role,first_name,last_name,email) values(a.id,'client',split_part(v_name,' ',1),trim(substr(v_name,length(split_part(v_name,' ',1))+1)),a.email) returning * into u;
  end if;
  if v_admin and u.role<>'admin' then update public.cs_users set role='admin' where id=u.id; end if;
  return u.id;
end $$;
create or replace function public.cs_open_territories() returns table(city text,state_code text,center_lat double precision,center_lng double precision) language sql stable security definer set search_path to 'pg_catalog','public' as $$ select city,state_code,center_lat,center_lng from public.cs_launch_territories where is_open order by city $$;
create table if not exists public.cs_launch_log(id bigint generated always as identity primary key,what text not null,is_open boolean not null,changed_by text not null,changed_at timestamptz not null default now());
alter table public.cs_launch_log enable row level security;
create or replace function public.cs_ops_launch_list() returns jsonb language plpgsql stable security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  return jsonb_build_object('cities',(select coalesce(jsonb_agg(jsonb_build_object('city',city,'state',state_code,'open',is_open,'radius',radius_miles) order by city),'[]') from public.cs_launch_territories),
    'services',(select jsonb_agg(jsonb_build_object('id',s.id,'name',s.name,'type_id',t.id,'type',t.name,'group',s.parent_subcategory,'price',s.base_price,'price_model',s.price_model,'open',coalesce(l.is_open,false),'ready',(select count(*) from public.cs_provider_service_map k join public.cs_stylists p on p.id=k.stylist_id where k.subcategory_id=s.id and k.approval_status='approved' and private.cs_stylist_ready(p))) order by t.sort_order,m.sort_order)
      from public.cs_provider_type_services m join public.cs_provider_types t on t.id=m.type_id join public.cs_subcategories s on s.id=m.service_id left join public.cs_service_launch l on l.service_id=s.id where s.is_active));
end $$;
create or replace function public.cs_ops_set_service_open(p_service_id text,p_open boolean) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  if p_open is null or not exists(select 1 from public.cs_provider_type_services t join public.cs_subcategories c on c.id=t.service_id and c.is_active where t.service_id=p_service_id) then raise exception 'This service is not on the starting list.'; end if;
  insert into public.cs_service_launch(service_id,is_open,opened_by,opened_at) values(p_service_id,p_open,(private.cs_me()).email,now()) on conflict(service_id) do update set is_open=excluded.is_open,opened_by=excluded.opened_by,opened_at=now(),updated_at=now();
  insert into public.cs_launch_log(what,is_open,changed_by) values('service '||p_service_id,p_open,(private.cs_me()).email); return p_open;
end $$;
-- Open or close every service for one provider type at once.
create or replace function public.cs_ops_set_type_open(p_type_id text,p_open boolean) returns integer language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare r record; n integer:=0;
begin
  for r in select m.service_id from public.cs_provider_type_services m join public.cs_subcategories c on c.id=m.service_id and c.is_active left join public.cs_service_launch l on l.service_id=m.service_id where m.type_id=p_type_id and coalesce(l.is_open,false) is distinct from p_open loop
    perform public.cs_ops_set_service_open(r.service_id,p_open); n:=n+1; end loop;
  return n;
end $$;
-- Set a flat price, or null to have the professional quote it.
create or replace function public.cs_ops_set_service_price(p_service_id text,p_price numeric) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  if not exists(select 1 from public.cs_provider_type_services where service_id=p_service_id) then raise exception 'This service is not on the starting list.'; end if;
  if p_price is not null and p_price not between 5 and 50000 then raise exception 'Enter a price between $5 and $50,000.'; end if;
  update public.cs_subcategories set price_model=case when p_price is null then 'custom_quote' else 'flat' end,base_price=round(p_price,2) where id=p_service_id;
  insert into public.cs_launch_log(what,is_open,changed_by) values('price '||p_service_id||' '||coalesce(round(p_price,2)::text,'quote'),exists(select 1 from public.cs_service_launch where service_id=p_service_id and is_open),(private.cs_me()).email); return true;
end $$;
create or replace function public.cs_ops_set_city(p_city text,p_state text,p_timezone text,p_lat double precision,p_lng double precision,p_radius numeric,p_open boolean) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  if length(trim(coalesce(p_city,'')))<2 or upper(coalesce(p_state,'')) !~ '^[A-Z]{2}$' or p_open is null or not exists(select 1 from pg_timezone_names where name=p_timezone) or p_lat not between -90 and 90 or p_lng not between -180 and 180 or p_radius not between 1 and 60 then raise exception 'Check the city details.'; end if;
  insert into public.cs_launch_territories(city,state_code,timezone,center_lat,center_lng,radius_miles,is_open,opened_by) values(trim(p_city),upper(p_state),p_timezone,p_lat,p_lng,p_radius,p_open,(private.cs_me()).email) on conflict(city,state_code) do update set is_open=excluded.is_open,radius_miles=excluded.radius_miles,opened_by=excluded.opened_by;
  insert into public.cs_launch_log(what,is_open,changed_by) values('city '||trim(p_city)||', '||upper(p_state),p_open,(private.cs_me()).email); return p_open;
end $$;
create or replace function public.cs_ops_toggle_city(p_city text,p_state text,p_open boolean) returns boolean language plpgsql security definer set search_path to 'pg_catalog','public','private' as $$
declare t public.cs_launch_territories%rowtype;
begin
  if not private.cs_is_operator() then raise exception 'Concierge access required' using errcode='42501'; end if;
  select * into t from public.cs_launch_territories where city=p_city and state_code=p_state; if not found then raise exception 'City not found'; end if;
  return public.cs_ops_set_city(t.city,t.state_code,t.timezone,t.center_lat,t.center_lng,t.radius_miles,p_open);
end $$;
revoke all on public.cs_launch_log from anon,authenticated; grant all on public.cs_launch_log,private.cs_admin_emails to service_role;

-- 14. Who may call what. The name-based and broadcast functions are switched off for browsers.
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='private' and p.proname like 'cs\_%' loop execute format('revoke all on function %s from public,anon,authenticated',f); execute format('grant execute on function %s to service_role',f); end loop;
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname in('cs_request_visit','cs_my_offers','cs_accept_offer','cs_decline_offer','cs_release_visit','cs_send_quote','cs_accept_quote','cs_submit_proof','cs_advance_visit','cs_visit_live','cs_send_message','cs_read_messages','cs_ask_concierge','cs_apply_professional','cs_my_professional','cs_set_hours','cs_ops_review_professional','cs_ops_live_board','cs_open_services','cs_open_territories','cs_join','cs_ops_launch_list','cs_ops_set_service_open','cs_ops_set_type_open','cs_ops_set_service_price','cs_ops_set_city','cs_ops_toggle_city') loop execute format('revoke all on function %s from public,anon',f); execute format('grant execute on function %s to authenticated,service_role',f); end loop;
end $$;
grant execute on function public.cs_open_services(),public.cs_open_territories() to anon;
revoke execute on function public.cs_request_booking(text,text,text,double precision,double precision,timestamptz,text),public.cs_accept_request(uuid),public.cs_available_requests(),public.cs_stylist_transition(uuid,text) from public,anon,authenticated;
commit;
