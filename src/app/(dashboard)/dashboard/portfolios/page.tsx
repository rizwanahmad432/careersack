import { PageTransition } from '@/features/dashboard/components/page-transition';
import { EmptyState } from '@/features/dashboard/components/empty-state';
import { PortfolioIllustration } from '@/features/dashboard/components/illustrations';

export default function PortfoliosPage() {
  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Portfolios
            </h1>

            <p className="text-muted-foreground mt-1">
              Showcase your work and projects.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm">
          <EmptyState
            title="No portfolios yet"
            description="Build a stunning portfolio to showcase your best work to potential employers."
            illustration={<PortfolioIllustration />}
          />
        </div>

      </div>
    </PageTransition>
  );
}