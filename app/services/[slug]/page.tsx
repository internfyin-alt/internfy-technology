import {services,siteName} from '@/lib/content';import {notFound} from 'next/navigation';import Link from 'next/link';import Nav from '../../nav';import Footer from '../../footer';
import { publicPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(service => service.slug === slug);
  if (!service) notFound();

  return publicPageMetadata({
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.desc,
    image: `/service-images/${service.slug}.webp`,
  });
}

export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(x=>x.slug===slug);if(!s)notFound();return <><Nav/><main className="wrap section"><span className="eyebrow">{siteName} Solutions</span><h1>{s.title}<em>.</em></h1><p className="intro">{s.desc}</p><div className="cards">{s.items.map(x=><div className="card" key={x}><span className="serviceicon">✓</span><h3>{x}</h3></div>)}</div><div className="actions"><Link className="btn" href="/contact">Request a proposal ↗</Link><Link className="btn outline" href="/dashboard">Open workspace</Link></div></main><Footer/></>}
