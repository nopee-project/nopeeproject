import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import ContactForm from '../../components/ContactForm';
import { LOCATION, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Contact Nopee Project',
  description: 'Contact Nopee Project in Green Lake City, Puri, Jakarta Barat — message us on WhatsApp about software, websites, hardware, networks, cloud, managed IT, or smart factory systems.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Contact</p>
        <section>
          <h1>Contact Nopee Project</h1>
          <p>Based in {LOCATION}.</p>
          <p>The fastest way to reach us is WhatsApp. Tell us what you need and we will reply with the next step.</p>
          <p><a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a></p>
        </section>
        <section>
          <h2>Send a message</h2>
          <p>Fill in the form — it opens WhatsApp with your message ready to send. No account or email needed.</p>
          <ContactForm />
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
