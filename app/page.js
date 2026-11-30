import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import JsonLd from '../components/JsonLd';
import { SERVICES, SITE_URL, WA_URL, LOCATION, pageMeta } from '../lib/site';

export const metadata = pageMeta({
  title: 'Nopee Project — IT Services in Jakarta Barat',
  description: 'IT services in Jakarta Barat: software development, websites, hardware, networks, cloud & servers, managed IT, data solutions, consulting, and smart factory systems — built by a small, hands-on team.',
  path: '/',
});

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Nopee Project',
  url: SITE_URL,
  description: 'IT services: software development, websites, hardware, networks, cloud & servers, managed IT, data solutions, consulting, and smart factory systems.',
  address: { '@type': 'PostalAddress', addressLocality: 'Puri, Jakarta Barat', addressRegion: 'Jakarta Barat', addressCountry: 'ID' },
  areaServed: 'Jakarta Barat',
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusiness} />
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>IT Services for <span>Growing Businesses</span></h1>
            <p>Software, websites, hardware, networks, cloud, and factory systems — designed, built, and supported by a small team that runs its own systems live.</p>
            <Link href="/services" className="btn">Our Services</Link>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
            <div className="hero-img"><img src="/hero-dashboard.webp" alt="Nopee Project systems dashboard" width="1600" height="900" /></div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>What We Do</h2>
            <p>We are a small IT team based in {LOCATION}. We build and look after the technology businesses depend on — from the first plan to daily support — and we use the same kind of systems in our own factory.</p>
            <div className="grid">
              {SERVICES.map((s) => (
                <article className="card" key={s.slug}>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <Link href={`/services/${s.slug}`} className="link">Learn more &rarr;</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Case Study: Smart Factory Systems</h2>
            <div className="case-study">
              <img src="/smart-factory.webp" alt="Ice factory production floor with pack counting and sensor monitoring" width="1600" height="900" />
              <div>
                <h3>Our own ice factory, fully digital</h3>
                <p>We built the complete digital system for our own ice factory — production logging, sales and stock, CCTV pack counting, water-sensor monitoring, and accounting. We sell that system, not ice.</p>
                <p>Production, stock, sensors, and reporting, connected in one place — proven in daily operation, not just on paper.</p>
                <Link href="/solutions/smart-factory" className="link">See how it works &rarr;</Link>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Why Work With Us</h2>
            <div className="grid">
              <div className="card"><h3>Small team, direct contact</h3><p>No layers, no account managers. You talk to the people who build and support your system.</p></div>
              <div className="card"><h3>Hands-on, not just advice</h3><p>We design, build, install, and maintain — and we keep supporting the system after launch.</p></div>
              <div className="card"><h3>Proven in our own factory</h3><p>Our factory systems run in daily operation, so we know what works in the real world.</p></div>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>How We Work</h2>
            <div className="steps">
              <div className="step"><h3>1. Consult</h3><p>We listen first: what you need, what you already have, and what success looks like.</p></div>
              <div className="step"><h3>2. Design</h3><p>We plan the system, architecture, and steps before anything is built.</p></div>
              <div className="step"><h3>3. Build</h3><p>We develop, install, configure, and test the system with you.</p></div>
              <div className="step"><h3>4. Support</h3><p>We monitor, maintain, and help your team use it — under a managed service contract if you want.</p></div>
            </div>
          </div>
        </section>
        <div className="wrap">
          <div className="cta">
            <h2>Tell us what you need</h2>
            <p>Based in {LOCATION}. Message us on WhatsApp and we will reply with the next step.</p>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
