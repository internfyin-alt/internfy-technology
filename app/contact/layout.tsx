import { publicPageMetadata } from '@/lib/seo';

export const metadata = publicPageMetadata({
  path: '/contact',
  title: 'Contact',
  description: 'Contact Internfy Technologies in Patna to discuss your website, digital marketing, or business automation needs and request a consultation.',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
