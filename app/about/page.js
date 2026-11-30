import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import { LOCATION, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Tentang Nopee Project',
  description: 'Nopee Project adalah tim IT kecil yang hands-on, berbasis di Green Lake City, Puri, Jakarta Barat. Kami membangun dan mengoperasikan sistem yang kami jual.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Beranda</Link> / Tentang</p>
        <section>
          <h1>Tentang Nopee Project</h1>
          <p>Nopee Project bukan perusahaan besar. Ini adalah MiBeng dan stafnya — tim kecil yang merancang, membangun, dan mendukung sistem IT untuk bisnis.</p>
          <p>Kami berbasis di {LOCATION}.</p>
          <p>Pendekatan kami hands-on: kami bekerja langsung dengan orang yang akan memakai sistem, kami membangunnya, memasangnya, dan tetap mendampingi agar terus berjalan. Kami tidak menyerahkan sistem lalu menghilang.</p>
          <p>Kami juga menjalankan sistem kami sendiri. Sistem pabrik yang kami tawarkan — pencatatan produksi, penjualan dan stok, penghitungan pack dengan CCTV, sensor, dan akuntansi — adalah sistem yang kami bangun dan pakai di pabrik es kami sendiri setiap hari. Karena itu kami bisa mempertanggungjawabkannya.</p>
        </section>
        <section>
          <h2>Apa yang kami kerjakan</h2>
          <p>Pengembangan perangkat lunak, website dan platform digital, hardware dan infrastruktur IT, jaringan, cloud dan server, layanan IT terkelola, solusi data dan bisnis, konsultasi IT, dan sistem smart factory. <Link href="/services" className="link">Lihat semua layanan &rarr;</Link></p>
        </section>
        <div className="cta">
          <h2>Bekerja sama dengan kami</h2>
          <p>Hubungi kami via WhatsApp dan ceritakan kebutuhan Anda.</p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
