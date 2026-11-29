import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import { SERVICES, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Our IT Services',
  description: 'Nine IT services from Nopee Project: software development, websites, hardware, networks, cloud & servers, managed IT, data solutions, consulting, and smart factory systems.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Services</p>
        <section>
          <h1>Our IT Services</h1>
          <p>From software and websites to networks, servers, and factory systems — every service is delivered by the same small, hands-on team.</p>
          <div className="grid">
            {SERVICES.map((s) => (
              <article className="card" key={s.slug}>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <Link href={`/services/${s.slug}`} className="link">Learn more &rarr;</Link>
              </article>
            ))}
          </div>
        </section>
        <div className="cta">
          <h2>Not sure which service you need?</h2>
          <p>Tell us what you are trying to do, and we will point you to the right service.</p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
