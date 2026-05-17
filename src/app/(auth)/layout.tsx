import { ReactNode } from 'react';
import Link from 'next/link';
import { BrandingPanel } from '@/features/auth/components/branding-panel';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex w-full">
      {/* Left Panel: Form */}
      <div className="flex-1 flex flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:w-[480px] xl:w-[540px] bg-background">
        <div className="absolute top-8 left-8 lg:static lg:mb-12 lg:ml-8">
          <Link href="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-sm"></div>
            CareerStack
          </Link>
        </div>
        <div className="mx-auto w-full max-w-[400px]">
          {children}
        </div>
      </div>

      {/* Right Panel: Branding (Hidden on mobile) */}
      <BrandingPanel />
    </div>
  );
}
