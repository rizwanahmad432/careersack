-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  username text unique not null check (
    length(username) >= 3 and 
    length(username) <= 30 and 
    username ~ '^[a-z0-9_]+$'
  ),
  display_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Explicit unique index for case-insensitive username lookups
create unique index profiles_username_lower_idx on public.profiles (lower(username));

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies
create policy "Anyone can read profiles."
  on public.profiles for select
  using (true);

create policy "Insert is handled by trigger."
  on public.profiles for insert
  with check (false);

create policy "Users can update their own profile."
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Delete is handled by trigger."
  on public.profiles for delete
  using (false);

-- Trigger for updated_at
create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.update_updated_at_column();

-- Trigger for auto-creating profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  base_username text;
  final_username text;
  suffix text;
  is_taken boolean;
begin
  -- derive base username from email prefix, keep only a-z0-9_
  base_username := lower(split_part(new.email, '@', 1));
  base_username := regexp_replace(base_username, '[^a-z0-9_]', '', 'g');
  
  if length(base_username) < 3 then
    base_username := lpad(base_username, 3, 'user');
  end if;

  if length(base_username) > 25 then
    base_username := substring(base_username from 1 for 25);
  end if;

  final_username := base_username;
  
  -- Check for collision
  loop
    select exists(select 1 from public.profiles where username = final_username) into is_taken;
    exit when not is_taken;
    
    -- If taken, append random 4 char string
    suffix := substring(md5(random()::text) from 1 for 4);
    final_username := base_username || '_' || suffix;
  end loop;

  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    final_username,
    null,
    null
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
