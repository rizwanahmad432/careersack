export const NAV_ITEMS = [
  { label: 'Home', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Resumes', href: '/dashboard/resumes', icon: 'FileText' },
  { label: 'Portfolios', href: '/dashboard/portfolios', icon: 'Briefcase' },
  { label: 'Outreach', href: '/dashboard/outreach', icon: 'Send' },
] as const;

export const BOTTOM_NAV_ITEMS = [
  { label: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
] as const;

export const SETTINGS_SUB_NAV = [
  { label: 'Profile', href: '/dashboard/settings/profile' },
] as const;
