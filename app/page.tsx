import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BarChart3, Bot, Building2, Camera, Code2, FileText, Globe2,
  LayoutDashboard, Megaphone, Mic2, ShieldCheck, Sparkles, Users, Workflow,
  type LucideIcon,
} from 'lucide-react';
import Nav from './nav';
import Footer from './footer';
import Projects from './projects';
import Testimonials from './testimonials';
import PageEffects from './page-effects';
import { contactPhone, services, siteLogo, siteName } from '@/lib/content';
import { publicPageMetadata, siteUrl } from '@/lib/seo';

const description = 'Internfy Technologies builds AI products, web applications, digital experiences and practical business software for ambitious teams.';

export const metadata = publicPageMetadata({
  path: '/',
  title: 'AI Products, Web Development & Digital Growth',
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

const collaborationSteps = [
  { number: '01', title: 'Share the opportunity', description: 'Tell us about your users, goals and what a good outcome looks like.' },
  { number: '02', title: 'Shape the right scope', description: 'We align on the approach, responsibilities, timeline and next steps before work begins.' },
  { number: '03', title: 'Build, review, refine', description: 'Work in clear stages, share progress and make decisions together.' },
];

const faqs = [
  {
    question: 'What kind of collaborations are you open to?',
    answer: 'We are open to conversations about AI products, web applications, prototypes and digital growth projects. We will first understand the fit and agree on a clear scope.',
  },
  {
    question: 'Can you work with an existing product or team?',
    answer: 'Yes. Share your current setup and where you need support. We can discuss a focused contribution that fits your team and project.',
  },
  {
    question: 'Our idea is early. Is it still worth reaching out?',
    answer: 'Absolutely. A short conversation can help clarify the users, problem and smallest useful pilot before committing to a larger build.',
  },
  {
    question: 'How do we get started?',
    answer: 'Send a brief through the contact form with your goals, preferred timeline and any links that help us understand the project. We will take it from there.',
  },
];

const team = [
  { name: 'Pursottam Kumar', role: 'Web Developer', photo: '/team/pursottam-kumar.webp' },
  { name: 'Shekhar Kumar', role: 'Web Developer', photo: '/team/shekhar-kumar.webp' },
  { name: 'Shakshi Kumari', role: 'Sales', photo: '/team/shakshi-kumari.webp' },
  { name: 'Ankit Kumar', role: 'Web Developer' },
  { name: 'Ankush Raj', role: 'Web Developer', photo: '/team/ankush-raj.webp' },
  { name: 'Ranjit Kumar', role: 'Digital Marketer' },
  { name: 'Sushil Kumar Suman', role: 'Digital Marketer', photo: '/team/sushil-kumar-suman.webp' },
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
    <figure className="ai-showcase" aria-label="Internfy AI product showcase">
      <div className="showcase-glow" aria-hidden="true" />
      <div className="product-console">
        <div className="console-top">
          <div className="window-dots"><i /><i /><i /></div>
          <span>Internfy · Product preview</span>
          <span className="live-pill"><i /> Concept demo</span>
        </div>
        <div className="console-grid">
          <article className="english-card">
            <div className="product-card-head">
              <span className="product-icon"><Mic2 size={19} /></span>
              <div><small>AI PRODUCT 01</small><h3>Speak English</h3></div>
            </div>
            <div className="conversation">
              <span className="chat-bubble ai">Let&apos;s practice introducing yourself.</span>
              <span className="chat-bubble user">Hi, I&apos;m learning to speak with confidence.</span>
              <span className="chat-bubble coach"><Sparkles size={11} /> Nice start. Try adding what you do.</span>
            </div>
            <div className="voice-line"><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="voice-status"><Mic2 size={14} /> Practice · listen · improve</div>
          </article>
          <article className="photo-card">
            <div className="product-card-head">
              <span className="product-icon"><Camera size={19} /></span>
              <div><small>AI PRODUCT 02</small><h3>AI Photo Studio</h3></div>
            </div>
            <div className="portrait-frame">
              <img src="/team/sonu-kumar.webp" alt="Founder portrait used in the AI Photo Studio concept preview" />
              <div className="portrait-overlay"><Sparkles size={14} /> Style preview concept</div>
            </div>
            <div className="photo-style-row"><span>Choose a look</span><i>Studio</i><i>Creative</i></div>
          </article>
        </div>
      </div>
      <figcaption className="founder-note">
        <Sparkles size={17} aria-hidden="true" />
        <span><strong>Product concepts in motion</strong><small>Illustrative preview · not a live product</small></span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <PageEffects />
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
              <span className="eyebrow hero-label"><Bot size={15} aria-hidden="true" /> AI products + digital engineering</span>
              <h1>We build AI.<br />We build apps.<br /><em>We build growth.</em></h1>
              <p className="intro">Internfy designs intelligent products and high-performance digital experiences—from AI speaking tools and photo studios to custom web apps and business platforms.</p>
              <div className="actions">
                <Link className="btn" href="/contact">Start a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link className="btn outline" href="#products">Explore our products <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
            <WorkspacePreview />
          </section>
          <div className="wrap trust-strip" aria-label="Capabilities">
            <span><ShieldCheck size={17} /> Product-first thinking</span>
            <span><Globe2 size={17} /> Built for global users</span>
            <span><Code2 size={17} /> Modern web engineering</span>
            <span><Bot size={17} /> Practical AI solutions</span>
          </div>
          <div className="wrap collaboration-ticker" aria-label="Open collaboration areas">
            <span>Open to collaboration</span>
            <div>
              <b>AI products</b><i />
              <b>Web platforms</b><i />
              <b>Research &amp; pilots</b><i />
              <b>Design partnerships</b>
            </div>
          </div>
        </div>

        <section id="services" className="wrap section" data-reveal>
          <span className="eyebrow">Services</span>
          <h2>One partner for <em>digital growth.</em></h2>
          <p className="muted">Services and software designed to work together.</p>
          <div className="cards">
            {services.map(service => (
              <ServiceCard key={service.slug} service={service} action="Explore solution" />
            ))}
          </div>
        </section>

        <section id="products" className="dark ai-products" data-reveal>
          <div className="wrap section">
            <span className="eyebrow">Internfy AI products</span>
            <h2>Useful AI for <em>everyday work and life.</em></h2>
            <p className="muted ai-section-copy">We are developing focused product concepts for communication, visual creation and property-team workflows.</p>
            <div className="ai-product-grid">
              <article className="ai-product-card speaking-product">
                <div className="ai-product-meta"><span>01</span><small>AI communication</small></div>
                <div className="ai-product-copy">
                  <span className="ai-product-icon"><Mic2 size={24} /></span>
                  <h3>AI English Speaking</h3>
                  <p>Practice real conversations with an AI speaking partner, get clear feedback and build confidence at your own pace.</p>
                  <ul>
                    <li>Natural voice conversations</li>
                    <li>Pronunciation and fluency guidance</li>
                    <li>Personalized practice sessions</li>
                  </ul>
                  <Link className="text-link" href="/products/english-speaking">Explore product concept <ArrowUpRight size={16} /></Link>
                </div>
              </article>
              <article className="ai-product-card photo-product">
                <div className="ai-product-meta"><span>02</span><small>AI visual creation</small></div>
                <div className="ai-product-copy">
                  <span className="ai-product-icon"><Camera size={24} /></span>
                  <h3>AI Photo Studio</h3>
                  <p>Create polished profile and brand visuals using AI, without complicated shoots or expensive design workflows.</p>
                  <ul>
                    <li>Professional portrait styles</li>
                    <li>Brand-ready product visuals</li>
                    <li>Fast, consistent output</li>
                  </ul>
                  <Link className="text-link" href="/products/photo-studio">Explore product concept <ArrowUpRight size={16} /></Link>
                </div>
              </article>
              <article className="ai-product-card property-product">
                <div className="ai-product-meta"><span>03</span><small>In development</small></div>
                <div className="ai-product-copy">
                  <span className="ai-product-icon"><Building2 size={24} /></span>
                  <h3>BuildFlow AI</h3>
                  <p>Help architecture and real estate teams turn incoming enquiries into organized briefs, consultations and site visits.</p>
                  <ul>
                    <li>Capture property or project requirements</li>
                    <li>Coordinate visits and follow-ups</li>
                    <li>Draft briefs for team review</li>
                  </ul>
                  <Link className="text-link" href="/products/buildflow-ai">Explore industry product <ArrowUpRight size={16} /></Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="wrap collaboration-section" data-reveal aria-labelledby="collaboration-heading">
          <div className="collaboration-copy">
            <span className="eyebrow">Looking ahead</span>
            <h2 id="collaboration-heading">Building something ambitious? <em>Let&apos;s build it together.</em></h2>
          </div>
          <div className="collaboration-options" role="list">
            <div role="listitem"><span>01</span><strong>Product partnership</strong><small>For shared AI and software ventures.</small></div>
            <div role="listitem"><span>02</span><strong>Client project</strong><small>For a focused web or growth engagement.</small></div>
            <div role="listitem"><span>03</span><strong>Technology pilot</strong><small>For prototypes, research and validation.</small></div>
          </div>
          <Link className="btn collaboration-cta" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
        </section>

        <Projects />

        <Testimonials />

        <section className="wrap section collaboration-playbook" data-reveal aria-labelledby="playbook-heading">
          <div className="playbook-heading">
            <span className="eyebrow">A clear way to start</span>
            <h2 id="playbook-heading">Good partnerships begin with <em>clarity.</em></h2>
            <p className="muted">No vague hand-offs. We make the first steps and shared expectations clear.</p>
          </div>
          <ol className="playbook-steps" role="list">
            {collaborationSteps.map(step => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="faq-block">
            <div>
              <span className="eyebrow">Good to know</span>
              <h2>Questions, <em>answered.</em></h2>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<span aria-hidden="true">+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <Link className="btn playbook-cta" href="/contact">Talk through an idea <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>

        <section id="process" className="wrap section" data-reveal>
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

        <section id="founder" className="wrap section founder-section" data-reveal aria-labelledby="founder-heading">
          <h2 id="founder-heading">Founder</h2>
          <div className="team-card founder-card">
            <TeamAvatar name="Sonu Kumar" photo="/team/sonu-kumar.webp" />
            <h3>Sonu Kumar</h3>
          </div>
        </section>

        <section id="team" className="wrap section team-section" data-reveal aria-labelledby="team-heading">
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
