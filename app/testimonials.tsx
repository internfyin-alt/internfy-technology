import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import { ArrowUpRight, Quote } from 'lucide-react';
import { featuredTestimonials, type TestimonialEntry } from '@/lib/testimonials';

export default async function Testimonials() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const client = url && key && !url.includes('YOUR_PROJECT') ? createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
  }) : null;

  let published: TestimonialEntry[] = [];
  if (client) {
    const result = await client.from('testimonials')
      .select('id,name,company,role,quote')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(6)
      .returns<TestimonialEntry[]>();
    if (result.error) {
      console.error('Unable to load approved testimonials:', result.error.message);
    } else {
      published = result.data ?? [];
    }
  }

  const publishedCompanies = new Set(published.map(item => item.company?.trim().toLowerCase()).filter(Boolean));
  const items = [
    ...published,
    ...featuredTestimonials.filter(item => !publishedCompanies.has(item.name.toLowerCase())),
  ].slice(0, 6);

  return (
    <section className="wrap section testimonial-section" data-reveal aria-labelledby="testimonials-heading">
      <div className="testimonial-heading">
        <span className="eyebrow">Partner feedback</span>
        <h2 id="testimonials-heading">Good work is built <em>together.</em></h2>
        <p className="muted">Shared by teams who have worked with us.</p>
        <Link className="text-link testimonial-submit-link" href="/share-feedback">
          Share your experience <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="testimonial-grid">
        {items.map(testimonial => {
          const initials = testimonial.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
          const attribution = [testimonial.role, testimonial.company].filter(Boolean).join(' · ');
          return (
            <figure className="testimonial-card" key={testimonial.id}>
              <Quote size={25} aria-hidden="true" />
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <span className="testimonial-mark">{initials}</span>
                <span><strong>{testimonial.name}</strong><small>{attribution || 'Client'}</small></span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
