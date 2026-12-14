import { publicPageMetadata } from '@/lib/seo';
import Footer from '../footer';
import Nav from '../nav';
import FeedbackForm from './form';

export const metadata = publicPageMetadata({
  path: '/share-feedback',
  title: 'Share your experience',
  description: 'Share feedback about working with Internfy Technologies.',
});

export default function ShareFeedbackPage() {
  return (
    <>
      <Nav />
      <main className="wrap section feedback-page">
        <div className="feedback-intro">
          <span className="eyebrow">A note from our team</span>
          <h1>Your experience helps others choose with <em>confidence.</em></h1>
          <p className="intro">If you have worked with Internfy, we would value an honest note about your experience. We review every submission and only publish feedback with your permission.</p>
        </div>
        <FeedbackForm />
      </main>
      <Footer />
    </>
  );
}
