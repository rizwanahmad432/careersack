'use server';

import { createClient } from '@/lib/supabase/server';
import { profileSchema, type ProfileInput } from './schemas';

export async function updateProfileAction(formData: FormData): Promise<{ error?: string; success?: boolean }> {
  const data = Object.fromEntries(formData.entries());
  const parsed = profileSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Invalid form data. Please check your inputs.' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized' };
  }

  // Check username uniqueness if it changed
  const { data: currentProfile } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', user.id)
    .single();

  if (currentProfile?.username !== parsed.data.username) {
    const { data: existingUser } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', parsed.data.username)
      .single();

    if (existingUser) {
      return { error: 'Username is already taken' };
    }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      display_name: parsed.data.display_name,
      username: parsed.data.username,
      bio: parsed.data.bio || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id);

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}

export async function checkUsernameAvailability(username: string): Promise<boolean> {
  if (!username || username.length < 3) return false;
  
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return false;

  const { data: profile } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', user.id)
    .single();

  // If it's their current username, it's available to them
  if (profile?.username === username) return true;

  const { data: existing } = await supabase
    .from('profiles')
    .select('id')
    .eq('username', username)
    .single();

  return !existing;
}
