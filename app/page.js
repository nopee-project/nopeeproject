import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import JsonLd from '../components/JsonLd';
import { SERVICES, SITE_URL, WA_URL, LOCATION, pageMeta } from '../lib/site';

export const metadata = pageMeta({
  title: 'Nopee Project — Layanan IT di Jakarta Barat',
  description: 'Layanan IT di Jakarta Barat: pengembangan perangkat lunak, website, hardware, jaringan, cloud & server, layanan IT terkelola, solusi data, konsultasi, dan sistem smart factory — dibangun oleh tim kecil yang hands-on.',
  path: '/',
});

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Nopee Project',
  url: SITE_URL,
  description: 'Layanan IT: pengembangan perangkat lunak, website, hardware, jaringan, cloud & server, layanan IT terkelola, solusi data, konsultasi, dan sistem smart factory.',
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
            <h1>Layanan IT untuk <span>Bisnis yang Bertumbuh</span></h1>
            <p>Perangkat lunak, website, hardware, jaringan, cloud, dan sistem pabrik — dirancang, dibangun, dan didukung oleh tim kecil yang menjalankan sistemnya sendiri secara langsung.</p>
            <Link href="/services" className="btn">Layanan Kami</Link>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
            <div className="hero-img"><img src="/hero-dashboard.webp" alt="Dashboard sistem Nopee Project" width="1600" height="900" /></div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Apa yang Kami Kerjakan</h2>
            <p>Kami adalah tim IT kecil yang berbasis di {LOCATION}. Kami membangun dan merawat teknologi yang diandalkan bisnis — dari perencanaan awal sampai dukungan harian — dan kami memakai sistem yang sama di pabrik kami sendiri.</p>
            <div className="grid">
              {SERVICES.map((s) => (
                <article className="card" key={s.slug}>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <Link href={`/services/${s.slug}`} className="link">Pelajari lebih lanjut &rarr;</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Studi Kasus: Sistem Smart Factory</h2>
            <div className="case-study">
              <img src="/smart-factory.webp" alt="Lantai produksi pabrik es dengan penghitungan pack dan monitoring sensor" width="1600" height="900" />
              <div>
                <h3>Pabrik es kami sendiri, sepenuhnya digital</h3>
                <p>Kami membangun sistem digital lengkap untuk pabrik es kami sendiri — pencatatan produksi, penjualan dan stok, penghitungan pack dengan CCTV, monitoring sensor air, dan akuntansi. Yang kami jual adalah sistemnya, bukan esnya.</p>
                <p>Produksi, stok, sensor, dan pelaporan, terhubung dalam satu tempat — terbukti dalam operasional sehari-hari, bukan hanya di atas kertas.</p>
                <Link href="/solutions/smart-factory" className="link">Lihat cara kerjanya &rarr;</Link>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Kenapa Bekerja Sama dengan Kami</h2>
            <div className="grid">
              <div className="card"><h3>Tim kecil, kontak langsung</h3><p>Tanpa lapisan, tanpa account manager. Anda berbicara langsung dengan orang yang membangun dan mendukung sistem Anda.</p></div>
              <div className="card"><h3>Hands-on, bukan sekadar saran</h3><p>Kami merancang, membangun, memasang, dan merawat — dan terus mendukung sistem setelah peluncuran.</p></div>
              <div className="card"><h3>Terbukti di pabrik kami sendiri</h3><p>Sistem pabrik kami berjalan dalam operasional sehari-hari, jadi kami tahu apa yang berhasil di dunia nyata.</p></div>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <h2>Cara Kami Bekerja</h2>
            <div className="steps">
              <div className="step"><h3>1. Konsultasi</h3><p>Kami mendengarkan dulu: apa yang Anda butuhkan, apa yang sudah Anda miliki, dan seperti apa hasil yang diinginkan.</p></div>
              <div className="step"><h3>2. Desain</h3><p>Kami merencanakan sistem, arsitektur, dan langkah-langkahnya sebelum ada yang dibangun.</p></div>
              <div className="step"><h3>3. Pembangunan</h3><p>Kami mengembangkan, memasang, mengonfigurasi, dan menguji sistem bersama Anda.</p></div>
              <div className="step"><h3>4. Dukungan</h3><p>Kami memonitor, merawat, dan membantu tim Anda menggunakannya — dengan kontrak layanan terkelola jika Anda mau.</p></div>
            </div>
          </div>
        </section>
        <div className="wrap">
          <div className="cta">
            <h2>Ceritakan kebutuhan Anda</h2>
            <p>Berkantor di {LOCATION}. Hubungi kami via WhatsApp dan kami akan membalas dengan langkah selanjutnya.</p>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
