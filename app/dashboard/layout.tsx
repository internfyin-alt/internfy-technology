import type { Metadata } from 'next';
import AdminTestimonialsLink from './admin-testimonials-link';

export const metadata: Metadata = {
  title: 'Dashboard',
  robots: { index: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<AdminTestimonialsLink /></>;
}
