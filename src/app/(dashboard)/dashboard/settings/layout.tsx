import { PageTransition } from '@/features/dashboard/components/page-transition';
import Link from 'next/link';
import { SETTINGS_SUB_NAV } from '@/features/dashboard/constants';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8 border-b pb-8">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account settings and preferences.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-48 lg:w-64 shrink-0">
            <nav className="flex space-x-2 md:flex-col md:space-x-0 md:space-y-1">
              {SETTINGS_SUB_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium rounded-md bg-muted text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          
          <div className="flex-1">
            {children}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
