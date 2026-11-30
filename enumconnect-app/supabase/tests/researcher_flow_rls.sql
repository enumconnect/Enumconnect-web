-- Synthetic researcher onboarding and ownership checks.
-- Run after the foundation and researcher_flow migrations in the Supabase SQL editor.
begin;

insert into auth.users (id, email, raw_user_meta_data) values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'researcher-a@test.invalid',
    '{"role":"researcher","full_name":"Researcher A","institution":"University A","research_area":"Public health"}'
  ),
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'researcher-b@test.invalid',
    '{"role":"researcher","full_name":"Researcher B","research_area":"Education"}'
  );

update auth.users
set email_confirmed_at = now()
where id in (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
);

update public.researcher_profiles
set department = 'Public Health',
    research_level = 'Researcher',
    short_bio = 'A researcher profile for RLS testing.',
    photo_path = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/profile.jpg'
where user_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- A complete, active researcher can create a project.
do $$
declare
  created_id uuid;
begin
  perform set_config(
    'request.jwt.claims',
    json_build_object('sub', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'role', 'authenticated')::text,
    true
  );
  set local role authenticated;

  insert into public.projects (
    title, location_state, location_lgas, target_responses
  )
  values ('Owned project', 'Kano', array['Nassarawa'], 20)
  returning id into created_id;

  assert created_id is not null, 'A complete researcher should create a project';
  reset role;
end $$;

-- An incomplete researcher cannot create projects or read another owner's.
do $$
declare
  visible_count integer;
  blocked boolean := false;
begin
  perform set_config(
    'request.jwt.claims',
    json_build_object('sub', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'role', 'authenticated')::text,
    true
  );
  set local role authenticated;

  select count(*) into visible_count from public.projects;
  assert visible_count = 0, 'B must not see A''s project';

  begin
    insert into public.projects (
      title, location_state, location_lgas, target_responses
    )
    values ('Incomplete project', 'Kano', array['Nassarawa'], 20);
  exception when insufficient_privilege then
    blocked := true;
  end;
  assert blocked, 'An incomplete researcher must not create a project';
  reset role;
end $$;

update public.profiles
set account_status = 'suspended'
where id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- Suspension preserves own-project read access but blocks project writes.
do $$
declare
  visible_count integer;
  updated_count integer;
  blocked boolean := false;
begin
  perform set_config(
    'request.jwt.claims',
    json_build_object('sub', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'role', 'authenticated')::text,
    true
  );
  set local role authenticated;

  select count(*) into visible_count from public.projects;
  assert visible_count = 1, 'A suspended researcher should still see their own project';

  update public.projects set title = 'Changed while suspended';
  get diagnostics updated_count = row_count;
  assert updated_count = 0, 'A suspended researcher must not edit projects';

  begin
    insert into public.projects (
      title, location_state, location_lgas, target_responses
    )
    values ('Suspended project', 'Kano', array['Nassarawa'], 20);
  exception when insufficient_privilege then
    blocked := true;
  end;
  assert blocked, 'A suspended researcher must not create projects';
  reset role;
end $$;

select 'RESEARCHER FLOW RLS TESTS PASSED' as result;
rollback;
