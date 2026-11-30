import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import WhatsAppFloat from '../../../components/WhatsAppFloat';
import JsonLd from '../../../components/JsonLd';
import { SITE_URL, WA_URL, whatsappUrl, pageMeta } from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Sistem Smart Factory — Studi Kasus Pabrik Es',
  description: 'Sistem smart factory yang dibangun dan dijalankan Nopee Project di pabrik esnya sendiri: pencatatan produksi, penjualan & stok, penghitungan pack dengan CCTV, monitoring sensor air, dan akuntansi/ERP.',
  path: '/solutions/smart-factory',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Smart Factory & Industrial IoT',
  description: 'Sistem pabrik dengan pencatatan produksi, pelacakan penjualan & stok, penghitungan pack dengan CCTV, monitoring sensor, dashboard, dan integrasi ERP.',
  provider: { '@type': 'ProfessionalService', name: 'Nopee Project', url: SITE_URL },
  areaServed: 'Jakarta Barat',
};

export default function SmartFactoryPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Beranda</Link> / Smart Factory</p>
        <section>
          <h1>Sistem Smart Factory — Dibangun dan Dijalankan di Pabrik Es Kami Sendiri</h1>
          <p>Kami tidak hanya memberi saran teknologi untuk pabrik. Kami membangun sistem digital lengkap untuk pabrik es kami sendiri, dan menjalankannya setiap hari. Sistem itulah yang kami tawarkan ke pabrik lain.</p>
          <p>Yang kami jual adalah sistemnya, bukan esnya. Jika pabrik Anda membutuhkan produksi, stok, sensor, dan pelaporan yang terhubung dalam satu tempat, inilah yang kami bangun.</p>
          <div className="hero-img"><img src="/smart-factory.webp" alt="Lantai produksi pabrik es dengan penghitungan pack dan monitoring sensor" width="1600" height="900" /></div>
        </section>
        <section>
          <h2>Apa yang dilakukan sistem ini</h2>
          <ul className="checklist">
            <li><strong>Aplikasi pencatatan produksi</strong> — operator mencatat produksi per shift dan ukuran, dengan sistem yang memeriksa duplikasi dan kesalahan.</li>
            <li><strong>Pelacakan penjualan dan stok</strong> — penjualan dicatat per shift, dengan stok yang dihitung dari produksi dan penjualan.</li>
            <li><strong>Penghitungan pack dengan CCTV</strong> — kamera menghitung pack jadi saat keluar dari sealer, jadi hitungan berasal dari lantai produksi, bukan dari ingatan.</li>
            <li><strong>Monitoring sensor level air</strong> — sensor memantau level air sehingga masalah terdeteksi lebih awal.</li>
            <li><strong>Akuntansi dan ERP</strong> — data produksi dan penjualan masuk ke akuntansi, sehingga gambaran bisnis selalu terbaru.</li>
            <li><strong>Dashboard dan laporan</strong> — total harian, rincian per ukuran, dan pengecekan yang membandingkan produksi dengan input penjualan.</li>
          </ul>
        </section>
        <section>
          <h2>Kenapa ini penting untuk pabrik Anda</h2>
          <p>Ketika produksi, penjualan, stok, dan sensor berada di tempat yang terpisah, tidak ada yang tahu angka sebenarnya. Satu sistem yang terhubung berarti lebih sedikit kesalahan, pengecekan lebih cepat, dan keputusan berdasarkan apa yang benar-benar terjadi di lantai produksi.</p>
          <p>Karena kami menjalankan sistem ini sendiri, kami tahu di mana sistem ini bermasalah, apa yang benar-benar dipakai operator, dan apa yang harus diperbaiki dulu.</p>
        </section>
        <div className="cta">
          <h2>Ingin sistem seperti ini untuk pabrik Anda?</h2>
          <p>Ceritakan apa yang diproduksi pabrik Anda dan bagaimana Anda melacaknya hari ini.</p>
          <a href={whatsappUrl('Halo Nopee Project, saya ingin sistem smart factory untuk pabrik saya.')} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
          <p><Link href="/services/smart-factory" className="btn btn-outline">Layanan Smart Factory</Link></p>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
