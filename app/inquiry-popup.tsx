'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { db } from '@/lib/supabase';
import { services, siteLogo, siteName } from '@/lib/content';
import { aiProducts } from '@/lib/products';

const popupSessionKey = 'internfy-inquiry-popup-seen';

export default function InquiryPopup() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(popupSessionKey)) return;

    const timer = window.setTimeout(() => setOpen(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closePopup();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function closePopup() {
    sessionStorage.setItem(popupSessionKey, '1');
    setOpen(false);
  }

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
      sessionStorage.setItem(popupSessionKey, '1');
    } catch (error) {
      setMsg(error instanceof Error ? error.message : 'Unable to submit your inquiry. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="inquiry-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-popup-title"
      onMouseDown={event => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <div className="inquiry-popup-card">
        <button
          ref={closeButtonRef}
          className="inquiry-popup-close"
          type="button"
          aria-label="Close inquiry popup"
          onClick={closePopup}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <div className="inquiry-popup-head">
          <img src={siteLogo} alt="" width={54} height={54} />
          <span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Start a project</span>
          <h2 id="inquiry-popup-title">Tell us what you want to build</h2>
          <p>Share a few details and the {siteName} team will get back to you shortly.</p>
        </div>
        <form className="form inquiry-popup-form" onSubmit={handleSubmit}>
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
          <label>Project details<textarea name="message" required maxLength={2000} placeholder="What are you building?" /></label>
          <button className="btn inquiry-popup-submit" disabled={busy}>
            {busy ? 'Sending...' : 'Send inquiry'} <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <p className={msg ? 'inquiry-popup-status' : ''} role="status">{msg}</p>
        </form>
      </div>
    </div>
  );
}
