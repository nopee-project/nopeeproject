import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ServiceCard from '../../components/ServiceCard';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import { SERVICES, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Layanan IT Kami',
  description: 'Sembilan layanan IT dari Nopee Project: pengembangan perangkat lunak, website, hardware, jaringan, cloud & server, layanan IT terkelola, solusi data, konsultasi, dan sistem smart factory.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <section>
          <h1>Layanan IT Kami</h1>
          <p>Dari perangkat lunak dan website sampai jaringan, server, dan sistem pabrik — semua layanan dikerjakan oleh tim kecil yang sama dan hands-on.</p>
          <div className="grid">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
        <div className="cta">
          <h2>Belum yakin layanan mana yang Anda butuhkan?</h2>
          <p>Ceritakan apa yang ingin Anda capai, dan kami akan mengarahkan Anda ke layanan yang tepat.</p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn">Chat WhatsApp</a>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
