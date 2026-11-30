import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import WhatsAppFloat from '../../../components/WhatsAppFloat';
import JsonLd from '../../../components/JsonLd';
import { SERVICES, serviceBySlug, SITE_URL, WA_URL, whatsappUrl, pageMeta } from '../../../lib/site';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = serviceBySlug(params.slug);
  if (!s) return {};
  return pageMeta({
    title: s.name,
    description: `${s.name} oleh Nopee Project di Jakarta Barat — ${s.short}`,
    path: `/services/${s.slug}`,
  });
}

export default function ServicePage({ params }) {
  const s = serviceBySlug(params.slug);
  if (!s) return null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.short,
    provider: { '@type': 'ProfessionalService', name: 'Nopee Project', url: SITE_URL },
    areaServed: 'Jakarta Barat',
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / {s.name}</p>
        <section>
          <h1>{s.name}</h1>
          <p>{s.intro}</p>
          <p>{s.body}</p>
          <h2>Yang termasuk</h2>
          <ul className="checklist">
            {s.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>
        <section>
          <h2>Layanan lainnya</h2>
          <div className="grid">
            {SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3).map((x) => (
              <article className="card" key={x.slug}>
                <h3>{x.name}</h3>
                <p>{x.short}</p>
                <Link href={`/services/${x.slug}`} className="link">Pelajari lebih lanjut &rarr;</Link>
              </article>
            ))}
          </div>
        </section>
        <div className="cta">
          <h2>Butuh {s.name}?</h2>
          <p>Hubungi kami via WhatsApp dan ceritakan kebutuhan Anda.</p>
          <a href={whatsappUrl(`Halo Nopee Project, saya butuh bantuan untuk ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
