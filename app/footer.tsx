import Link from 'next/link';
import { ArrowUpRight, Linkedin, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactPhone, services, siteLogo, siteName, whatsappUrl } from '@/lib/content';

export default function Footer({ showConsultation = false }: { showConsultation?: boolean }) {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="wrap">
        {showConsultation && (
          <div className="footer-consultation">
            <div>
              <h2>Let’s talk about your <em>next project.</em></h2>
              <p>Tell us what you want to build, improve, or automate.</p>
            </div>
            <Link className="btn" href="/contact">
              Book a consultation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img src={siteLogo} alt="" width={38} height={38} />
              <span>{siteName}</span>
            </Link>
            <p>Web development, digital marketing, and business software for growing teams.</p>
          </div>

          <nav aria-label="Explore Internfy Technologies">
            <h2>Explore</h2>
            <ul role="list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/#projects">Completed projects</Link></li>
              <li><Link href="/#team">Our team</Link></li>
              <li><Link href="/#process">How it works</Link></li>
              <li><Link href="/#products">Workspace</Link></li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2>Services</h2>
            <ul role="list">
              {services.map(service => (
                <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h2>Contact</h2>
            <a className="footer-phone" href={`tel:+91${contactPhone}`}>
              <Phone size={16} aria-hidden="true" /> {contactPhone}
            </a>
            <div className="footer-office">
              <MapPin size={17} aria-hidden="true" />
              <div>
                <h3>PATNA (HEAD OFFICE)</h3>
                <address>House No-216, MIG, Near Malahi Pakri Chowk, Kankarbagh, Patna-800020, Bihar</address>
              </div>
            </div>
            <a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              className="footer-linkedin"
              href="https://www.linkedin.com/company/internfy-technologies/posts/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} aria-hidden="true" /> Follow us on LinkedIn
            </a>
            <Link href="/contact">Send an inquiry</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} {siteName}</p>
          <Link href="/privacy">Privacy notice</Link>
        </div>
      </div>
    </footer>
  );
}
