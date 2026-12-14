import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { notFound } from 'next/navigation';
import { featuredProjects } from '@/lib/projects';
import { publicPageMetadata } from '@/lib/seo';
import Footer from '../../footer';
import Nav from '../../nav';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find(item => item.slug === slug);
  if (!project) notFound();

  return publicPageMetadata({
    path: `/projects/${project.slug}`,
    title: `${project.title} case study`,
    description: project.description,
    image: project.screenshotUrl,
  });
}

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <main className="case-study-page">
        <section className="case-study-hero">
          <div className="wrap">
            <Link className="back-link" href="/#projects"><ArrowLeft size={15} /> Selected work</Link>
            <span className="eyebrow">{project.category} · Case study</span>
            <h1>{project.title}</h1>
            <p className="intro">{project.description}</p>
            <a className="btn" href={project.project_url ?? '#'} target="_blank" rel="noopener noreferrer">
              Visit live project <ArrowUpRight size={16} />
            </a>
            <div className="case-study-image">
              <img src={project.screenshotUrl} alt={`${project.title} website screenshot`} width={1200} height={750} />
            </div>
          </div>
        </section>

        <section className="wrap section case-study-details">
          <article>
            <span className="eyebrow">The context</span>
            <h2>Who the project serves</h2>
            <p>{project.projectContext}</p>
          </article>
          <article>
            <span className="eyebrow">The focus</span>
            <h2>What the experience needed to do</h2>
            <p>{project.focus}</p>
          </article>
        </section>

        <section className="case-study-scope">
          <div className="wrap section">
            <span className="eyebrow">Delivered scope</span>
            <h2>What&apos;s <em>included.</em></h2>
            <ul className="case-deliverables" role="list">
              {project.deliverables.map(item => (
                <li key={item}><Check size={17} aria-hidden="true" /> {item}</li>
              ))}
            </ul>
            <p className="case-study-note">This case study describes the visible project scope. No performance figures are included because verified outcome data was not provided.</p>
          </div>
        </section>

        <section className="wrap case-study-cta">
          <div><span className="eyebrow">Have a similar challenge?</span><h2>Let&apos;s plan your next build.</h2></div>
          <Link className="btn" href="/contact">Discuss your project <ArrowUpRight size={16} /></Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
