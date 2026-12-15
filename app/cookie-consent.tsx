'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';

const cookieConsentKey = 'internfy-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(cookieConsentKey)) {
      const timer = window.setTimeout(() => setVisible(true), 3200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  function saveConsent(value: 'accepted' | 'rejected') {
    localStorage.setItem(cookieConsentKey, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-consent" aria-label="Cookie consent">
      <div className="cookie-consent-icon"><Cookie size={25} aria-hidden="true" /></div>
      <div className="cookie-consent-copy">
        <strong>We use cookies</strong>
        <p>
          We use cookies to understand how visitors use our website and improve your experience.
          Read our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
      <div className="cookie-consent-actions">
        <button type="button" className="btn outline" onClick={() => saveConsent('rejected')}>Reject</button>
        <button type="button" className="btn" onClick={() => saveConsent('accepted')}>Accept</button>
      </div>
    </aside>
  );
}
