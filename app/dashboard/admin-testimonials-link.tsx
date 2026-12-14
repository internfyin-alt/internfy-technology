'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { db } from '@/lib/supabase';

export default function AdminTestimonialsLink() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;
    async function checkAdmin() {
      try {
        const client = db();
        const { data: userData, error: userError } = await client.auth.getUser();
        if (userError) throw userError;
        if (!userData.user) return;
        const { data, error } = await client.rpc('is_platform_admin');
        if (error) throw error;
        if (active) setIsAdmin(data === true);
      } catch (error) {
        console.error('Unable to verify platform admin access:', error);
      }
    }

    void checkAdmin();
    return () => { active = false; };
  }, []);

  if (!isAdmin) return null;
  return <Link className="admin-testimonials-link" href="/dashboard/testimonials">Review testimonials</Link>;
}
