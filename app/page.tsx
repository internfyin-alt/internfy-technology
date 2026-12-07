import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BarChart3, Code2, FileText, LayoutDashboard,
  Megaphone, Sparkles, Users, Workflow, type LucideIcon,
} from 'lucide-react';
import Nav from './nav';
import Footer from './footer';
import Projects from './projects';
import { contactPhone, services, siteLogo, siteName } from '@/lib/content';
import { publicPageMetadata, siteUrl } from '@/lib/seo';

const description = 'Internfy Technologies in Patna helps businesses build websites, reach customers through digital marketing, and manage CRM, billing, and automation.';

export const metadata = publicPageMetadata({
  path: '/',
  title: 'Web Development & Digital Marketing',
  description,
});

const structuredData = siteUrl && {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': new URL('#organization', siteUrl).href,
      name: siteName,
      url: siteUrl.href,
      logo: new URL(siteLogo, siteUrl).href,
      telephone: `+91${contactPhone}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'House No-216, MIG, Near Malahi Pakri Chowk, Kankarbagh',
        addressLocality: 'Patna',
        addressRegion: 'Bihar',
        postalCode: '800020',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      name: siteName,
      url: siteUrl.href,
      publisher: { '@id': new URL('#organization', siteUrl).href },
    },
  ],
};

const serviceIcons: Partial<Record<string, LucideIcon>> = {
  'digital-marketing': Megaphone,
  'web-development': Code2,
  automation: Workflow,
  crm: Users,
  billing: FileText,
  analytics: BarChart3,
};

const previewNavigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'CRM & leads', icon: Users },
  { label: 'Invoices', icon: FileText },
  { label: 'Automation', icon: Workflow },
  { label: 'Reports', icon: BarChart3 },
];

const processSteps = [
  { title: 'Discover your goals', image: 'discover' },
  { title: 'Build the right solution', image: 'build' },
  { title: 'Launch, measure and improve', image: 'improve' },
];

const team = [
  { name: 'Ujjwal Kumar', role: 'Digital Marketer', photo: '/team/ujjwal-kumar.webp' },
  { name: 'Pursottam Kumar', role: 'Web Developer', photo: '/team/pursottam-kumar.webp' },
  { name: 'Shekhar Kumar', role: 'Web Developer', photo: '/team/shekhar-kumar.webp' },
  { name: 'Shakshi Kumari', role: 'Sales', photo: '/team/shakshi-kumari.webp' },
  { name: 'Ankit Kumar', role: 'Web Developer' },
  { name: 'Ranjit Kumar', role: 'Digital Marketer' },
  { name: 'Golu Singh', role: 'Web Developer' },
  { name: 'Shalini Kumari', role: 'Web Developer', photo: '/team/shalini-kumari.webp' },
  { name: 'Sonali Kumari' },
];

function ServiceCard({ service, action }: { service: (typeof services)[number]; action: string }) {
  return (
    <Link className="service card service-feature" href={`/services/${service.slug}`}>
      <img
        className="service-image"
        src={`/service-images/${service.slug}.webp`}
        alt=""
        width={960}
        height={540}
        loading="lazy"
        decoding="async"
      />
      <div className="service-content">
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <b>{action} <ArrowUpRight size={15} aria-hidden="true" /></b>
      </div>
    </Link>
  );
}

function TeamAvatar({ name, photo }: { name: string; photo?: string }) {
  return (
    <div className="team-avatar">
      {photo ? (
        <img className="team-photo" src={photo} alt="" width={144} height={144} loading="lazy" decoding="async" />
      ) : (
        <span className="team-initials" aria-hidden="true">
          {name.split(' ').map(part => part[0]).join('')}
        </span>
      )}
    </div>
  );
}

function WorkspacePreview() {
  return (
    <figure className="preview">
      <div aria-hidden="true">
        <div className="previewtop">
          <div className="window-dots"><i /><i /><i /></div>
          <small>{siteName} / Overview</small>
          <LayoutDashboard size={15} />
        </div>
        <div className="previewbody">
          <aside>
            <b>Workspace</b>
            {previewNavigation.map(({ label, icon: Icon }, index) => (
              <div key={label} className={index === 0 ? 'preview-active' : undefined}>
                <Icon size={13} /><span>{label}</span>
              </div>
            ))}
          </aside>
          <div className="previewmain">
            <h2>Business overview</h2>
            <div className="mini-grid">
              {[['Revenue', '₹84,500'], ['Leads', '248'], ['Conversion', '24%']].map(([label, value]) => (
                <div key={label}><small>{label}</small><strong>{value}</strong></div>
              ))}
            </div>
            <div className="graph">
              <div className="graph-heading"><b>Revenue activity</b><small>Last 10 weeks</small></div>
              <div className="bars">
                {[28, 42, 35, 57, 48, 72, 60, 88, 76, 94].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
            <div className="previewfoot"><span><i /> Workflow active</span><small>New lead → Create task</small></div>
          </div>
        </div>
      </div>
      <figcaption className="sample">Illustrative workspace preview</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      )}
      <Nav />
      <main>
        <div className="hero-backdrop">
          <section className="hero wrap">
            <div>
              <span className="eyebrow hero-label"><Sparkles size={15} aria-hidden="true" /> Digital services & business software</span>
              <h1>Build smarter.<br />Automate better.<br /><em>Grow faster.</em></h1>
              <p className="intro">Grow your business with web development, digital marketing, and one workspace for CRM, billing, and automation.</p>
              <div className="actions">
                <Link className="btn" href="/contact">Book a consultation <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link className="btn outline" href="/dashboard">Explore workspace <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
            <WorkspacePreview />
          </section>
          <nav className="wrap capability-links" aria-label="Featured services">
            {services.slice(0, 4).map(service => {
              const Icon = serviceIcons[service.slug] ?? Sparkles;
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <Icon size={19} aria-hidden="true" /> {service.title}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>
        </div>

        <section id="services" className="wrap section">
          <span className="eyebrow">Services</span>
          <h2>One partner for <em>digital growth.</em></h2>
          <p className="muted">Services and software designed to work together.</p>
          <div className="cards">
            {services.map(service => (
              <ServiceCard key={service.slug} service={service} action="Explore solution" />
            ))}
          </div>
        </section>

        <section id="products" className="dark">
          <div className="wrap section">
            <span className="eyebrow">{siteName} Workspace</span>
            <h2>Run your business in <em>one workspace.</em></h2>
            <div className="cards product-cards">
              {services.slice(2).map(service => (
                <ServiceCard key={service.slug} service={service} action="Learn more" />
              ))}
            </div>
            <Link className="btn" href="/login?signup=1">Create your workspace <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <Projects />

        <section id="process" className="wrap section">
          <span className="eyebrow">How it works</span>
          <h2>From idea to impact.</h2>
          <ol className="cards process-list" role="list">
            {processSteps.map(({ title, image }, index) => (
              <li className="card process-card" key={title}>
                <img className="service-image" src={`/process-images/${image}.webp`} alt="" width={960} height={540} loading="lazy" decoding="async" />
                <div className="process-step">
                  <span className="serviceicon" aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="founder" className="wrap section founder-section" aria-labelledby="founder-heading">
          <h2 id="founder-heading">Founder</h2>
          <div className="team-card founder-card">
            <TeamAvatar name="Sonu Kumar" photo="/team/sonu-kumar.webp" />
            <h3>Sonu Kumar</h3>
          </div>
        </section>

        <section id="team" className="wrap section team-section" aria-labelledby="team-heading">
          <h2 id="team-heading">Our <em>Team</em></h2>
          <ul className="team-grid" role="list">
            {team.map(({ name, role, photo }) => (
              <li className="team-card" key={name}>
                <TeamAvatar name={name} photo={photo} />
                <h3>{name}</h3>
                {role && <p className="team-role">{role}</p>}
              </li>
            ))}
          </ul>
        </section>

      </main>
      <Footer showConsultation />
    </>
  );
}
