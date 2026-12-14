import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteLogo, siteName, whatsappUrl } from '@/lib/content';

export default function Nav() {
  return (
    <>
      <header className="nav">
        <div className="wrap navinner">
          <Link href="/" className="brand">
            <img src={siteLogo} alt="" />
            <span className="brand-name">{siteName}</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/#products">AI Products</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/#process">How it works</Link>
            <Link href="/#team">Our Team</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="navactions">
            <Link href="/login">Log in</Link>
            <Link className="btn" href="/login?signup=1">Get started <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </div>
      </header>
      <a
        className="whatsapp-button no-print"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteName} on WhatsApp`}
      >
        <MessageCircle size={20} aria-hidden="true" />
        WhatsApp
      </a>
    </>
  );
}
