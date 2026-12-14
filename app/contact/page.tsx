'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Clock3, MessageCircle } from 'lucide-react';
import Nav from '../nav';
import Footer from '../footer';
import { db } from '@/lib/supabase';
import { contactPhone, services, whatsappUrl } from '@/lib/content';
import { aiProducts } from '@/lib/products';

export default function Contact() {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMsg('');
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const { error } = await db().rpc('submit_inquiry', {
        p_name: data.get('name'),
        p_email: data.get('email'),
        p_phone: data.get('phone'),
        p_service: data.get('service'),
        p_message: data.get('message'),
      });
      if (error) throw error;
      setMsg('Thank you. Your inquiry has been received.');
      form.reset();
    } catch (error) {
      setMsg(error instanceof Error ? error.message : 'Unable to submit your inquiry. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Nav />
      <main className="wrap section contact-page">
        <div className="contact-copy">
          <span className="eyebrow">Let&apos;s build together</span>
          <h1>Turn your idea into a <em>real product.</em></h1>
          <p className="intro">For AI product partnerships, web applications, digital growth or a custom collaboration—tell us what you are building.</p>
          <div className="contact-options">
            <a href={`tel:+91${contactPhone}`}>
              <span><MessageCircle size={18} /></span>
              <div><small>Call or WhatsApp</small><strong>+91 {contactPhone}</strong></div>
              <ArrowUpRight size={16} />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <span><Clock3 size={18} /></span>
              <div><small>Partnership inquiry</small><strong>Start on WhatsApp</strong></div>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <form className="card form contact-form" onSubmit={handleSubmit}>
          <div>
            <span className="eyebrow">Project inquiry</span>
            <h2>Tell us about it</h2>
          </div>
          <div className="fields">
            <label>Name<input name="name" required maxLength={100} placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required maxLength={200} placeholder="you@company.com" /></label>
          </div>
          <div className="fields">
            <label>Phone<input name="phone" maxLength={30} placeholder="+91 ..." /></label>
            <label>Area of interest
              <select name="service">
                <option>AI product partnership</option>
                {aiProducts.map(product => <option key={product.slug}>{product.title}</option>)}
                {services.map(service => <option key={service.slug}>{service.title}</option>)}
              </select>
            </label>
          </div>
          <label>Project or partnership details
            <textarea name="message" required maxLength={2000} placeholder="What are you building, and how could we work together?" />
          </label>
          <label className="check"><input type="checkbox" required /> I agree to be contacted about this inquiry.</label>
          <button className="btn" disabled={busy}>{busy ? 'Submitting...' : 'Send partnership inquiry'} <ArrowUpRight size={16} /></button>
          <p className={msg ? 'form-status' : ''} role="status">{msg}</p>
        </form>
      </main>
      <Footer />
    </>
  );
}
