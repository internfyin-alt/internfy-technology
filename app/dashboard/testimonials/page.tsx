'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, EyeOff, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { db } from '@/lib/supabase';

type TestimonialStatus = 'pending' | 'approved' | 'rejected';
type Testimonial = {
  id: string;
  name: string;
  company: string;
  role: string | null;
  email: string;
  quote: string;
  status: TestimonialStatus;
  created_at: string;
};

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong.';
}

export default function AdminTestimonialsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const client = db();
        const { data: userData, error: userError } = await client.auth.getUser();
        if (userError) throw userError;
        if (!userData.user) {
          router.replace('/login');
          return;
        }

        const { data: admin, error: adminError } = await client.rpc('is_platform_admin');
        if (adminError) throw adminError;
        if (admin !== true) {
          if (active) setDenied(true);
          return;
        }

        const { data, error: queryError } = await client.rpc('admin_testimonials');
        if (queryError) throw queryError;
        if (active) setItems(data ?? []);
      } catch (loadError) {
        if (active) setError(messageOf(loadError));
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => { active = false; };
  }, [router]);

  async function setStatus(id: string, status: TestimonialStatus) {
    setBusyId(id);
    setError('');
    try {
      const { error: updateError } = await db().from('testimonials').update({ status }).eq('id', id);
      if (updateError) throw updateError;
      setItems(current => current.map(item => item.id === id ? { ...item, status } : item));
    } catch (updateError) {
      setError(messageOf(updateError));
    } finally {
      setBusyId('');
    }
  }

  if (loading) return <main className="auth">Loading testimonial reviews...</main>;
  if (denied) return <main className="auth"><section className="card"><h1>Admin access required</h1><Link href="/dashboard">Back to dashboard</Link></section></main>;

  return (
    <main className="wrap section testimonial-admin">
      <Link className="back-link" href="/dashboard"><ArrowLeft size={15} /> Dashboard</Link>
      <span className="eyebrow">Platform admin</span>
      <h1>Review testimonials</h1>
      <p className="muted">Only approve genuine feedback that the client has authorized for public display.</p>
      {error && <p className="error" role="alert">{error}</p>}
      {items.length ? (
        <div className="testimonial-admin-list">
          {items.map(item => (
            <article className="card testimonial-admin-card" key={item.id}>
              <div className="testimonial-admin-meta">
                <div><h2>{item.name} · {item.company}</h2><p>{item.role || 'Client'} · {item.email}</p></div>
                <span className={`testimonial-status status-${item.status}`}>{item.status}</span>
              </div>
              <blockquote>{item.quote}</blockquote>
              <small>Submitted {new Date(item.created_at).toLocaleDateString()}</small>
              <div className="actions">
                {item.status !== 'approved' && <button className="btn" disabled={busyId === item.id} onClick={() => void setStatus(item.id, 'approved')}><Check size={16} /> Approve</button>}
                {item.status !== 'rejected' && <button className="btn outline" disabled={busyId === item.id} onClick={() => void setStatus(item.id, 'rejected')}><X size={16} /> Reject</button>}
                {item.status === 'approved' && <button className="btn outline" disabled={busyId === item.id} onClick={() => void setStatus(item.id, 'pending')}><EyeOff size={16} /> Unpublish</button>}
              </div>
            </article>
          ))}
        </div>
      ) : <p className="card">No testimonial submissions yet.</p>}
    </main>
  );
}
