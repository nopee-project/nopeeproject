import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import WhatsAppFloat from '../../../components/WhatsAppFloat';
import JsonLd from '../../../components/JsonLd';
import { SITE_URL, WA_URL, whatsappUrl, pageMeta } from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Smart Factory System — Ice Factory Case Study',
  description: 'The smart factory system Nopee Project built and runs in its own ice factory: production logging, sales & stock, CCTV pack counting, water-sensor monitoring, and accounting/ERP.',
  path: '/solutions/smart-factory',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Smart Factory & Industrial IoT',
  description: 'Factory systems with production logging, sales & stock tracking, CCTV pack counting, sensor monitoring, dashboards, and ERP integration.',
  provider: { '@type': 'ProfessionalService', name: 'Nopee Project', url: SITE_URL },
  areaServed: 'Jakarta Barat',
};

export default function SmartFactoryPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Smart Factory</p>
        <section>
          <h1>Smart Factory System — Built and Run in Our Own Ice Factory</h1>
          <p>We do not just advise factories on technology. We built the complete digital system for our own ice factory, and we run it every day. That is the system we offer to other factories.</p>
          <p>We sell the system, not ice. If your factory needs production, stock, sensors, and reporting connected in one place, this is what we build.</p>
          <div className="hero-img"><img src="/smart-factory.webp" alt="Ice factory production floor with pack counting and sensor monitoring" width="1600" height="900" /></div>
        </section>
        <section>
          <h2>What the system does</h2>
          <ul className="checklist">
            <li><strong>Production logging app</strong> — operators log production by shift and size, with the system checking for duplicates and mistakes.</li>
            <li><strong>Sales and stock tracking</strong> — sales logged by shift, with stock calculated from production and sales.</li>
            <li><strong>CCTV pack counting</strong> — cameras count finished packs as they come off the sealer, so counts come from the floor, not from memory.</li>
            <li><strong>Water-level sensor monitoring</strong> — sensors watch water levels so problems are spotted early.</li>
            <li><strong>Accounting and ERP</strong> — production and sales data feed into accounting, so the business picture stays up to date.</li>
            <li><strong>Dashboards and reports</strong> — daily totals, per-size breakdowns, and checks that compare production against sales input.</li>
          </ul>
        </section>
        <section>
          <h2>Why it matters for your factory</h2>
          <p>When production, sales, stock, and sensors live in separate places, nobody knows the real numbers. One connected system means fewer errors, faster checks, and decisions based on what actually happened on the floor.</p>
          <p>Because we run this system ourselves, we know where it breaks, what operators actually use, and what to fix first.</p>
        </section>
        <div className="cta">
          <h2>Want a system like this for your factory?</h2>
          <p>Tell us what your factory produces and how you track it today.</p>
          <a href={whatsappUrl('Hello Nopee Project, I want a smart factory system for my factory.')} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
          <p><Link href="/services/smart-factory" className="btn btn-outline">Smart Factory Service</Link></p>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
