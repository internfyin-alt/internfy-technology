export type TestimonialEntry = {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  quote: string;
};

export const featuredTestimonials: TestimonialEntry[] = [
  {
    id: 'royal-stone-construction',
    name: 'Royal Stone Construction',
    company: null,
    role: 'Project partner',
    quote: 'Internfy provided excellent service to Royal Stone Construction. The team was supportive and coordinated well throughout.',
  },
  {
    id: 'picpro',
    name: 'PIC PRO',
    company: null,
    role: 'Project partner',
    quote: 'The team at Internfy was very supportive, and the service was excellent.',
  },
];
