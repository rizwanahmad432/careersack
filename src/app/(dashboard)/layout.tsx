import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Sidebar, TopBar } from '@/features/dashboard/components/navigation';
import { Toaster } from '@/components/ui/sonner';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return (
    <div className="flex min-h-screen bg-muted/10">
      <Sidebar user={user} profile={profile} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar user={user} profile={profile} />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
