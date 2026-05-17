"use client";

import { PageTransition } from '@/features/dashboard/components/page-transition';
import { EmptyState } from '@/features/dashboard/components/empty-state';
import { ResumeIllustration } from '@/features/dashboard/components/illustrations';

export default function ResumesPage() {
  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Resumes
            </h1>

            <p className="text-muted-foreground mt-1">
              Manage and tailor your professional resumes.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm">
          <EmptyState
            title="No resumes yet"
            description="Create your first tailored resume to start applying for jobs with confidence."
            actionLabel="Create Resume"
            onAction={() => {
              console.log("Create Resume clicked");
            }}
            illustration={<ResumeIllustration />}
          />
        </div>

      </div>
    </PageTransition>
  );
}