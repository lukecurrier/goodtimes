-- Profiles: application-specific user information
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Artists: owned by an individual user
create table public.artists (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint artist_name_not_empty check (length(trim(name)) > 0)
);

-- Index for finding all artists belonging to a user
create index artists_owner_user_id_idx
  on public.artists(owner_user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', '')
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.artists enable row level security;

-- Users can read their own profile
create policy "Users can view their own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

-- Users can update their own profile
create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- Users can read their own artists
create policy "Users can view their own artists"
on public.artists
for select
to authenticated
using ((select auth.uid()) = owner_user_id);

-- Users can create artists under their own account
create policy "Users can create their own artists"
on public.artists
for insert
to authenticated
with check ((select auth.uid()) = owner_user_id);

-- Users can update their own artists
create policy "Users can update their own artists"
on public.artists
for update
to authenticated
using ((select auth.uid()) = owner_user_id)
with check ((select auth.uid()) = owner_user_id);

-- Users can delete their own artists
create policy "Users can delete their own artists"
on public.artists
for delete
to authenticated
using ((select auth.uid()) = owner_user_id);