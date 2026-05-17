import { PageTransition } from '@/features/dashboard/components/page-transition';
import { EmptyState } from '@/features/dashboard/components/empty-state';
import { OutreachIllustration } from '@/features/dashboard/components/illustrations';

export default function OutreachPage() {
  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Outreach
            </h1>

            <p className="text-muted-foreground mt-1">
              Manage networking and applications.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm">
          <EmptyState
            title="No campaigns yet"
            description="Start an outreach campaign to connect with recruiters and network effectively."
            illustration={<OutreachIllustration />}
          />
        </div>

      </div>
    </PageTransition>
  );
}