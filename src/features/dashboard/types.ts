import type { User } from '@supabase/supabase-js';
import type { Tables } from '@/types/database';

export type Profile = Tables<'profiles'>;

export interface DashboardUser {
  user: User;
  profile: Profile | null;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
}
