export type AIProduct = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  stageLabel: string;
  stageDescription: string;
  directionNote: string;
  directions: string[];
  collaborationFocus: string;
};

export const aiProducts: AIProduct[] = [
  {
    slug: 'english-speaking',
    title: 'AI English Speaking',
    category: 'AI communication',
    tagline: 'A calmer way to practise speaking with confidence.',
    description: 'A concept for an AI speaking companion that helps people practise everyday English conversations at their own pace.',
    stageLabel: 'Concept in development',
    stageDescription: 'Exploring the product direction with potential collaborators.',
    directionNote: 'These are areas we are exploring, not features currently available in a released product.',
    directions: [
      'Guided, everyday conversation scenarios',
      'Speaking feedback designed to be clear and encouraging',
      'Practice that can fit around a learner’s schedule',
    ],
    collaborationFocus: 'We are open to collaborating with education teams, language experts and product partners to shape the right learning experience.',
  },
  {
    slug: 'photo-studio',
    title: 'AI Photo Studio',
    category: 'AI visual creation',
    tagline: 'Make professional visual content easier to create.',
    description: 'A concept for an AI-powered studio experience for creating polished portraits and visual content for profiles and brands.',
    stageLabel: 'Concept in development',
    stageDescription: 'Exploring the product direction with potential collaborators.',
    directionNote: 'These are areas we are exploring, not features currently available in a released product.',
    directions: [
      'Simple style selection for different use cases',
      'Portrait concepts for professional profiles',
      'Visual content ideas for small brands and teams',
    ],
    collaborationFocus: 'We are open to collaborating with creative teams, photographers and technology partners to shape a useful, responsible product.',
  },
  {
    slug: 'buildflow-ai',
    title: 'BuildFlow AI',
    category: 'Architecture & real estate operations',
    tagline: 'Turn property and project enquiries into the right next step.',
    description: 'An AI-assisted enquiry workflow for property and architecture teams: capture requirements, qualify intent, coordinate site visits or design consultations, and keep follow-ups organized.',
    stageLabel: 'In development',
    stageDescription: 'We are shaping an early workflow and looking for property and architecture teams to collaborate with.',
    directionNote: 'The product is in development. These workflow directions are planned and may evolve with pilot partners.',
    directions: [
      'Capture location, property or project type, budget range and timeline',
      'Organize and qualify buyer, seller or project enquiries for the right team',
      'Coordinate site visits or design consultations with timely follow-ups',
      'Prepare draft project briefs from firm-approved information for human review',
    ],
    collaborationFocus: 'We are looking for architecture firms, property developers, brokers and real estate teams to help validate the workflow against real day-to-day operations.',
  },
];
