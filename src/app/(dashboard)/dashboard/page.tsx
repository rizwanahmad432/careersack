import { PageTransition } from '@/features/dashboard/components/page-transition';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Briefcase, Send, TrendingUp } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function DashboardHomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, username')
    .eq('id', user.id)
    .single();

  const greeting = profile?.display_name 
    ? `Welcome back, ${profile.display_name.split(' ')[0]}!` 
    : 'Welcome to your dashboard!';

  const stats = [
    { title: 'Active Resumes', value: '0', icon: FileText, change: '+0% from last month' },
    { title: 'Portfolio Views', value: '0', icon: Briefcase, change: '+0% from last month' },
    { title: 'Outreach Sent', value: '0', icon: Send, change: '+0% from last month' },
    { title: 'Response Rate', value: '0%', icon: TrendingUp, change: '+0% from last month' },
  ];

  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{greeting}</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your career today.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent career activities will appear here.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground text-sm border-t border-dashed mt-4">
              No recent activity to show.
            </CardContent>
          </Card>
          
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with CareerStack.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4 border-t border-dashed">
              <div className="flex items-center gap-4 cursor-pointer hover:bg-muted p-2 rounded-md transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Create a Resume</p>
                  <p className="text-xs text-muted-foreground">Tailor for a specific role</p>
                </div>
              </div>
              <div className="flex items-center gap-4 cursor-pointer hover:bg-muted p-2 rounded-md transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Build Portfolio</p>
                  <p className="text-xs text-muted-foreground">Showcase your projects</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
