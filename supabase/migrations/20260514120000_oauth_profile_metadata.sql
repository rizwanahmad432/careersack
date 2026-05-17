-- Update the trigger function to handle OAuth metadata (name and avatar)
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
  derived_display_name text;
  derived_avatar_url text;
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

  -- Extract display_name and avatar_url from metadata if available (useful for OAuth)
  derived_display_name := coalesce(
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'name',
    null
  );

  derived_avatar_url := coalesce(
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'picture',
    null
  );

  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    final_username,
    derived_display_name,
    derived_avatar_url
  );
  return new;
end;
$$;
