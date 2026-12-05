export const projectScreenshotBucket = 'completed-projects';

export type CompletedProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  project_url: string | null;
  screenshot_path: string;
};

export type ProjectCard = Omit<CompletedProject, 'screenshot_path'> & { screenshotUrl: string };

export const featuredProjects: ProjectCard[] = [
  {
    id: 'royal-stone-construction',
    title: 'Royal Stone Construction',
    category: 'Construction & Architecture',
    description: 'A website for a Patna construction and architecture firm, with service listings and a quote request form.',
    project_url: 'https://royalstoneconstruction.in/',
    screenshotUrl: '/projects/royal-stone-construction.webp',
  },
  {
    id: 'picpro',
    title: 'PIC PRO',
    category: 'Photography & Videography',
    description: 'A portfolio website for a photography and videography studio, with event galleries, films, and shoot enquiries.',
    project_url: 'https://picpro.in/',
    screenshotUrl: '/projects/picpro.webp',
  },
];
