-- Rollback for 20261230_prive_sos_parity.up.sql. Generated from the live definitions on 2026-12-30.
-- Data is kept: the two registries and chat are renamed to *_retired, never dropped.
begin;
set local check_function_bodies=off;
drop trigger if exists cs_a_service_launch_guard on public.cs_bookings;
drop trigger if exists cs_visit_status_changed on public.cs_bookings;
drop trigger if exists cs_payment_to_earnings on public.cs_booking_payments;
drop trigger if exists cs_rating_rollup on public.cs_ratings;
drop trigger if exists cs_on_duty_guard on public.cs_stylists;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where (n.nspname='private' and p.proname in('cs_me','cs_my_stylist','cs_is_operator','cs_miles','cs_eta_minutes','cs_stylist_ready','cs_visit_distance','cs_service_launch_guard','cs_dispatch_one','cs_dispatch_tick','cs_on_duty_guard','cs_visit_status_changed','cs_payment_to_earnings','cs_rating_rollup','cs_visit_role')) or (n.nspname='public' and p.proname in('cs_request_visit','cs_my_offers','cs_accept_offer','cs_decline_offer','cs_release_visit','cs_send_quote','cs_accept_quote','cs_submit_proof','cs_advance_visit','cs_visit_live','cs_send_message','cs_read_messages','cs_ask_concierge','cs_apply_professional','cs_my_professional','cs_set_hours','cs_ops_review_professional','cs_ops_live_board','cs_open_services','cs_open_territories','cs_join','cs_ops_launch_list','cs_ops_set_service_open','cs_ops_set_type_open','cs_ops_set_service_price','cs_ops_set_city','cs_ops_toggle_city'))
  loop execute format('drop function %s',f); end loop;
end $$;
CREATE OR REPLACE FUNCTION public.cs_handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_parts text[];
begin
  v_parts:=regexp_split_to_array(trim(coalesce(new.raw_user_meta_data->>'full_name','')), '\s+');
  insert into public.cs_users(auth_id,role,first_name,last_name,email)
  values(new.id,'client',coalesce(v_parts[1],''),case when array_length(v_parts,1)>1 then array_to_string(v_parts[2:array_length(v_parts,1)],' ') else '' end,new.email)
  on conflict(auth_id) do nothing;
  return new;
end; $function$;
drop index if exists public.cs_bookings_client_request_key,public.cs_booking_offers_once,public.cs_provider_service_map_once,public.cs_ratings_once,public.cs_stylist_earnings_once,public.cs_proof_once,public.cs_stylists_user_once;
-- Column values are saved before the columns go.
create table if not exists public.cs_booking_parity_retired as select id,request_key,quote_status,quote_note,dispatch_radius_miles from public.cs_bookings;
alter table public.cs_booking_parity_retired enable row level security; revoke all on public.cs_booking_parity_retired from anon,authenticated;
alter table public.cs_bookings drop column if exists request_key,drop column if exists quote_status,drop column if exists quote_note,drop column if exists dispatch_radius_miles;
alter table if exists public.cs_service_launch rename to cs_service_launch_retired;
alter table if exists public.cs_launch_territories rename to cs_launch_territories_retired;
alter table if exists public.cs_launch_log rename to cs_launch_log_retired;
alter table if exists private.cs_admin_emails rename to cs_admin_emails_retired;
alter table if exists public.cs_visit_messages rename to cs_visit_messages_retired;
-- The starting list. New services nobody has used are removed; any that were used are switched off and kept.
drop table if exists public.cs_provider_type_services cascade; drop table if exists public.cs_provider_types;
delete from public.cs_subcategories c where c.id=any(array['sk_exfoliation','ms_relaxation','ms_sports','ms_deep_tissue','ft_private_training','ft_conditioning']) and not exists(select 1 from public.cs_bookings where subcategory_id=c.id) and not exists(select 1 from public.cs_provider_service_map where subcategory_id=c.id) and not exists(select 1 from public.cs_service_addons where subcategory_id=c.id) and not exists(select 1 from public.cs_pricing_rules where subcategory_id=c.id);
update public.cs_subcategories set is_active=false where id=any(array['sk_exfoliation','ms_relaxation','ms_sports','ms_deep_tissue','ft_private_training','ft_conditioning']);
delete from public.cs_categories c where c.id in('massage','fitness') and not exists(select 1 from public.cs_subcategories where category_id=c.id) and not exists(select 1 from public.cs_bookings where category_id=c.id) and not exists(select 1 from public.cs_portfolio where category_id=c.id);
update public.cs_categories set is_active=false where id in('massage','fitness');
-- Browser access exactly as it was.
do $$ declare t text; begin for t in select tablename from pg_tables where schemaname='public' and tablename like 'cs\_%' and tablename not like '%\_retired' loop execute format('revoke all on public.%I from anon,authenticated,service_role',t); end loop; end $$;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_addons to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_addons to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_addons to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_events to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_events to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_events to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_fees to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_fees to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_fees to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_offers to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_offers to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_offers to service_role;
grant SELECT on public.cs_booking_payments to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_booking_payments to service_role;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_bookings to anon;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_bookings to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_bookings to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_categories to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_categories to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_categories to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_customer_intake to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_customer_intake to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_customer_intake to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_disputes to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_disputes to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_disputes to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_notifications to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_notifications to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_notifications to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_payment_events to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_payments to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_payments to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_payments to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_portfolio to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_portfolio to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_portfolio to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_pricing_rules to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_pricing_rules to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_pricing_rules to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_promo_codes to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_promo_codes to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_promo_codes to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_proof_of_service to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_proof_of_service to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_proof_of_service to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_service_map to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_service_map to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_service_map to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_tags to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_tags to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_provider_tags to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_qa_issues to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_qa_issues to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_qa_issues to service_role;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_ratings to anon;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_ratings to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_ratings to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_regulated_intake to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_regulated_intake to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_regulated_intake to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_safety_events to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_safety_events to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_safety_events to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_service_addons to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_service_addons to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_service_addons to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_session_shares to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_session_shares to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_session_shares to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_availability to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_availability to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_availability to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_earnings to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_earnings to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylist_earnings to service_role;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_stylists to anon;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_stylists to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_stylists to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subcategories to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subcategories to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subcategories to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subscriptions to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subscriptions to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_subscriptions to service_role;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_users to anon;
grant REFERENCES,SELECT,TRIGGER,TRUNCATE on public.cs_users to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_users to service_role;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_waitlist to anon;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_waitlist to authenticated;
grant DELETE,INSERT,REFERENCES,SELECT,TRIGGER,TRUNCATE,UPDATE on public.cs_waitlist to service_role;
grant update(avatar_url,city,first_name,gender,last_name,phone,state) on public.cs_users to authenticated;
grant execute on function cs_accept_request(uuid) to authenticated;
grant execute on function cs_accept_request(uuid) to service_role;
grant execute on function cs_available_requests() to authenticated;
grant execute on function cs_available_requests() to service_role;
grant execute on function cs_request_booking(text,text,text,double precision,double precision,timestamp with time zone,text) to authenticated;
grant execute on function cs_request_booking(text,text,text,double precision,double precision,timestamp with time zone,text) to service_role;
grant execute on function cs_stylist_transition(uuid,text) to authenticated;
grant execute on function cs_stylist_transition(uuid,text) to service_role;
commit;
