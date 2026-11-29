import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import { LOCATION, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'About Nopee Project',
  description: 'Nopee Project is a small, hands-on IT team based in Green Lake City, Puri, Jakarta Barat. We build and operate the systems we sell.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Home</Link> / About</p>
        <section>
          <h1>About Nopee Project</h1>
          <p>Nopee Project is not a big company. It is MiBeng and his staff — a small team that designs, builds, and supports IT systems for businesses.</p>
          <p>We are based in {LOCATION}.</p>
          <p>Our approach is hands-on: we work directly with the people who will use the system, we build it, install it, and stay around to keep it running. We do not hand over a system and disappear.</p>
          <p>We also run our own systems. The factory system we offer — production logging, sales and stock, CCTV pack counting, sensors, and accounting — is the system we built and use in our own ice factory every day. That is why we can stand behind it.</p>
        </section>
        <section>
          <h2>What we do</h2>
          <p>Software development, websites and digital platforms, hardware and IT infrastructure, networks, cloud and servers, managed IT, data and business solutions, IT consulting, and smart factory systems. <Link href="/services" className="link">See all services &rarr;</Link></p>
        </section>
        <div className="cta">
          <h2>Work with us</h2>
          <p>Message us on WhatsApp and tell us what you need.</p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
