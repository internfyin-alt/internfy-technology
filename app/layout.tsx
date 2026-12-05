import type { Metadata } from 'next';
import { siteName } from '@/lib/content';
import './style.css';
export const metadata: Metadata = {
  title: { default: `${siteName} | Build. Automate. Grow.`, template: `%s | ${siteName}` },
  description: 'Digital marketing, web development, CRM, billing and business automation in one place.',
  icons: { icon: '/logo.webp' },
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
