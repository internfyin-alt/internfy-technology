import { createClient } from '@supabase/supabase-js';
import { ArrowUpRight, Images } from 'lucide-react';
import { featuredProjects, projectScreenshotBucket, type CompletedProject } from '@/lib/projects';

function projectLinkKey(url: string | null) {
  return url?.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

export default async function Projects() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const client = url && key && !url.includes('YOUR_PROJECT') ? createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
  }) : null;
  const result = await client?.from('completed_projects')
    .select('id,title,category,description,project_url,screenshot_path')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .returns<CompletedProject[]>();
  const featuredLinks = new Set(featuredProjects.map(project => projectLinkKey(project.project_url)));
  const publishedProjects = client && result?.data ? result.data
    .filter(project => !project.project_url || !featuredLinks.has(projectLinkKey(project.project_url)))
    .map(project => ({
      ...project,
      screenshotUrl: client.storage.from(projectScreenshotBucket).getPublicUrl(project.screenshot_path).data.publicUrl,
    })) : [];
  const projects = [...featuredProjects, ...publishedProjects];

  return (
    <section id="projects" className="project-section" aria-labelledby="projects-heading">
      <div className="wrap section">
        <h2 id="projects-heading">Completed <em>Projects</em></h2>
        {projects.length > 0 ? (
          <ul className="cards project-grid" role="list">
            {projects.map(project => (
              <li className="card project-card" key={project.id}>
                <img className="project-screenshot" src={project.screenshotUrl} alt={`${project.title} screenshot`} loading="lazy" decoding="async" />
                <div className="project-details">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.title}</h3>
                  {project.description && <p className="muted">{project.description}</p>}
                  {project.project_url && (
                    <a href={project.project_url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`}>
                      Visit project <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card project-empty">
            <Images size={24} aria-hidden="true" />
            <p>{result?.error ? 'Projects are temporarily unavailable.' : 'Completed projects will appear here once published.'}</p>
          </div>
        )}
      </div>
    </section>
  );
}
