export const projectScreenshotBucket = 'completed-projects';

export type CompletedProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  project_url: string | null;
  screenshot_path: string;
};

export type ProjectCard = Omit<CompletedProject, 'screenshot_path'> & {
  screenshotUrl: string;
  slug: string;
  projectContext: string;
  focus: string;
  deliverables: string[];
};

export const featuredProjects: ProjectCard[] = [
  {
    id: 'royal-stone-construction',
    slug: 'royal-stone-construction',
    title: 'Royal Stone Construction',
    category: 'Construction & Architecture',
    description: 'A website for a Patna construction and architecture firm, with service listings and a quote request form.',
    projectContext: 'A Patna construction and architecture firm needed a clear way to present its services online.',
    focus: 'Bring the service information together and give prospective clients a direct way to request a quote.',
    deliverables: ['Business website', 'Service listings', 'Quote request form'],
    project_url: 'https://royalstoneconstruction.in/',
    screenshotUrl: '/projects/royal-stone-construction.webp',
  },
  {
    id: 'picpro',
    slug: 'picpro',
    title: 'PIC PRO',
    category: 'Photography & Videography',
    description: 'A portfolio website for a photography and videography studio, with event galleries, films, and shoot enquiries.',
    projectContext: 'A photography and videography studio wanted a home for its event work, films and shoot enquiries.',
    focus: 'Present visual work in a portfolio experience and make it easy for visitors to enquire about a shoot.',
    deliverables: ['Portfolio website', 'Event galleries', 'Film showcase', 'Shoot enquiry path'],
    project_url: 'https://picpro.in/',
    screenshotUrl: '/projects/picpro.webp',
  },
];
