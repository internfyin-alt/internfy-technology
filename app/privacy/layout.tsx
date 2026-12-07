import { publicPageMetadata } from '@/lib/seo';

export const metadata = publicPageMetadata({
  path: '/privacy',
  title: 'Privacy Notice',
  description: 'Read how Internfy Technologies uses information submitted through its inquiry form and account workspaces.',
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
