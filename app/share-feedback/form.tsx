'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { db } from '@/lib/supabase';

export default function FeedbackForm() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    const form = event.currentTarget;
    const values = new FormData(form);

    try {
      const { error: submitError } = await db().rpc('submit_testimonial', {
        p_name: values.get('name'),
        p_company: values.get('company'),
        p_role: values.get('role'),
        p_email: values.get('email'),
        p_quote: values.get('quote'),
        p_consent: values.get('consent') === 'on',
      });
      if (submitError) throw new Error(submitError.message);
      form.reset();
      setMessage('Thank you. Your feedback has been sent for review.');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to send feedback. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card form feedback-form" onSubmit={submit}>
      <div>
        <span className="eyebrow">Client feedback</span>
        <h2>Share your experience</h2>
        <p className="muted">Submissions are reviewed before appearing publicly. Your email is visible only to platform admins and is never displayed.</p>
      </div>
      <div className="fields">
        <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Company<input name="company" required maxLength={120} autoComplete="organization" /></label>
        <label>Role <span className="muted">(optional)</span><input name="role" maxLength={100} autoComplete="organization-title" /></label>
        <label>Work email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <label>Your feedback<textarea name="quote" required minLength={20} maxLength={1200} rows={5} placeholder="Tell us what working with Internfy was like." /></label>
      <label className="check"><input name="consent" type="checkbox" required /> I confirm this is genuine feedback and allow Internfy to publish it with my name and company if approved.</label>
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Submit for review'} <ArrowUpRight size={16} /></button>
      <p className="feedback-status" role="status">{message}</p>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
