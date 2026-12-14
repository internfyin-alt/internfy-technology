import Nav from '../nav';
import Footer from '../footer';
import { siteName } from '@/lib/content';

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="wrap section">
        <h1>Privacy notice</h1>
        <p>{siteName} stores information submitted through inquiry forms and account workspaces to provide the requested services. Workspace data is restricted by database access policies.</p>
        <p>If you submit a testimonial, your email is visible only to platform admins and is not published. Your name, company, role and feedback are displayed publicly only after an administrator approves the submission.</p>
        <p>This is a starter notice. The operator must publish its actual contact details, retention policy, processors and applicable privacy disclosures before public launch.</p>
      </main>
      <Footer />
    </>
  );
}
