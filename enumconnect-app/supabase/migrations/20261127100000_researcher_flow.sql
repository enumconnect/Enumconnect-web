begin;

create table public.researcher_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  institution text check (institution is null or char_length(institution) <= 200),
  research_area text check (research_area is null or char_length(research_area) <= 160),
  department text check (department is null or char_length(department) <= 120),
  research_level text check (research_level is null or char_length(research_level) <= 40),
  short_bio text check (short_bio is null or char_length(short_bio) <= 300),
  photo_path text,
  fieldwork_states text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint researcher_profiles_photo_path_owner
    check (photo_path is null or photo_path like user_id::text || '/%')
);

create trigger researcher_profiles_set_updated_at
  before update on public.researcher_profiles
  for each row execute function public.set_updated_at();

insert into public.researcher_profiles (user_id, institution, research_area)
select
  p.id,
  nullif(btrim(u.raw_user_meta_data ->> 'institution'), ''),
  nullif(btrim(u.raw_user_meta_data ->> 'research_area'), '')
from public.profiles p
join auth.users u on u.id = p.id
where p.role = 'researcher'
on conflict (user_id) do nothing;

create function public.create_researcher_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  signup_metadata jsonb;
begin
  if new.role <> 'researcher' then
    return new;
  end if;

  select u.raw_user_meta_data
  into signup_metadata
  from auth.users u
  where u.id = new.id;

  insert into public.researcher_profiles (user_id, institution, research_area)
  values (
    new.id,
    nullif(btrim(signup_metadata ->> 'institution'), ''),
    nullif(btrim(signup_metadata ->> 'research_area'), '')
  );

  return new;
end;
$$;

revoke execute on function public.create_researcher_profile_for_new_user()
  from public, anon, authenticated;

create trigger profiles_create_researcher_profile
  after insert on public.profiles
  for each row execute function public.create_researcher_profile_for_new_user();

create function public.is_email_verified()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users u
    where u.id = (select auth.uid())
      and u.email_confirmed_at is not null
  )
$$;

revoke execute on function public.is_email_verified() from public, anon;
grant execute on function public.is_email_verified() to authenticated;

alter table public.researcher_profiles enable row level security;
revoke all on public.researcher_profiles from anon, authenticated;
grant select on public.researcher_profiles to authenticated;
grant update (
  institution,
  research_area,
  department,
  research_level,
  short_bio,
  photo_path,
  fieldwork_states
) on public.researcher_profiles to authenticated;

create policy researcher_profiles_select_owner
  on public.researcher_profiles for select to authenticated
  using (
    user_id = (select auth.uid())
    and public.is_email_verified()
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and p.role = 'researcher'
        and p.account_status in ('active', 'suspended')
    )
  );

create policy researcher_profiles_update_owner
  on public.researcher_profiles for update to authenticated
  using (
    user_id = (select auth.uid())
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
  )
  with check (
    user_id = (select auth.uid())
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
  );

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid()
    references public.profiles (id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  description text check (description is null or char_length(description) <= 2000),
  location_state text not null check (char_length(location_state) between 1 and 80),
  location_lgas text[] not null check (cardinality(location_lgas) > 0),
  start_date date,
  end_date date,
  target_responses integer not null check (target_responses > 0),
  status text not null default 'draft'
    check (status in ('draft', 'recruiting', 'active', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_dates_order check (
    start_date is null or end_date is null or end_date >= start_date
  )
);

create index projects_owner_created_idx
  on public.projects (owner_id, created_at desc);

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to authenticated;
grant insert (
  title,
  description,
  location_state,
  location_lgas,
  start_date,
  end_date,
  target_responses
) on public.projects to authenticated;
grant update (
  title,
  description,
  location_state,
  location_lgas,
  start_date,
  end_date,
  target_responses
) on public.projects to authenticated;

create policy projects_select_owner
  on public.projects for select to authenticated
  using (
    owner_id = (select auth.uid())
    and public.is_email_verified()
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and p.role = 'researcher'
        and p.account_status in ('active', 'suspended')
    )
  );

create policy projects_insert_complete_active_researcher
  on public.projects for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and nullif(btrim(p.full_name), '') is not null
    )
    and exists (
      select 1
      from public.researcher_profiles rp
      where rp.user_id = (select auth.uid())
        and nullif(btrim(rp.research_area), '') is not null
        and nullif(btrim(rp.department), '') is not null
        and nullif(btrim(rp.research_level), '') is not null
        and nullif(btrim(rp.short_bio), '') is not null
        and rp.photo_path is not null
    )
  );

create policy projects_update_active_owner
  on public.projects for update to authenticated
  using (
    owner_id = (select auth.uid())
    and public.current_account_type() = 'researcher'
  )
  with check (
    owner_id = (select auth.uid())
    and public.current_account_type() = 'researcher'
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'researcher-photos',
  'researcher-photos',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
);

create policy researcher_photos_select_owner
  on storage.objects for select to authenticated
  using (
    bucket_id = 'researcher-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.is_email_verified()
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and p.role = 'researcher'
        and p.account_status in ('active', 'suspended')
    )
  );

create policy researcher_photos_insert_active_owner
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'researcher-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
  );

create policy researcher_photos_update_active_owner
  on storage.objects for update to authenticated
  using (
    bucket_id = 'researcher-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
  )
  with check (
    bucket_id = 'researcher-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.current_account_type() = 'researcher'
    and public.is_email_verified()
  );

commit;
