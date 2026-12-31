-- lets the rules for consultations, minors and groups stay tested; these are not on the real list
insert into cs_provider_types values('qa_only','QA only','test',999); insert into cs_provider_type_services values('qa_only','ac_botox',1),('qa_only','kt_teen_glam',2),('qa_only','be_bride_party',3);
insert into auth.users(email,encrypted_password,raw_user_meta_data) select e,'pass1234',jsonb_build_object('full_name',n,'app','prive') from (values('client@qa.test','Cora Client'),('client2@qa.test','Rae Second'),('near@qa.test','Nia Near'),('far@qa.test','Fay Far'),('ops@qa.test','Ops Lead'),('newpro@qa.test','Nora New')) x(e,n);
insert into auth.users(email,encrypted_password,raw_user_meta_data) values('other@qa.test','pass1234','{"full_name":"Other App"}');
update cs_users set role='admin' where email='ops@qa.test';
do $$ declare r record; v uuid; v_s uuid; begin
 for r in select * from (values('near@qa.test','Nia N.',33.7850,-84.3840,4.8),('far@qa.test','Fay F.',33.8400,-84.3790,5.0)) x(email,nm,lat,lng,rating) loop
  update cs_users set role='stylist' where email=r.email returning id into v;
  insert into cs_stylists(user_id,display_name,rating,service_mode,studio_name,studio_address,studio_lat,studio_lng,license_type,license_state,license_verified,license_expiry,id_verified,bg_check_passed,insurance_verified,stripe_account_id,stripe_onboarding_complete,stripe_details_submitted,stripe_charges_enabled,stripe_payouts_enabled,onboarding_step,on_duty,current_lat,current_lng,last_location_at)
  values(v,r.nm,r.rating,'both',r.nm||' Studio','10 Studio Way',r.lat,r.lng,'Cosmetology','GA',true,current_date+300,true,true,true,'acct_test_'||left(r.email,3),true,true,true,true,'approved',true,r.lat,r.lng,now()) returning id into v_s;
  insert into cs_provider_service_map(stylist_id,category_id,subcategory_id,approval_status) select v_s,category_id,id,'approved' from cs_subcategories where id in('mg_haircut','hair_barber_cut','bw_wax','ac_botox','kt_teen_glam','be_bride_party','hair_kids_cut') or price_model='custom_quote';
 end loop; end $$;
