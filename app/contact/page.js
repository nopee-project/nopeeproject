import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import ContactForm from '../../components/ContactForm';
import { LOCATION, WA_URL, pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Hubungi Nopee Project',
  description: 'Hubungi Nopee Project di Green Lake City, Puri, Jakarta Barat — hubungi kami via WhatsApp tentang perangkat lunak, website, hardware, jaringan, cloud, layanan IT terkelola, atau sistem smart factory.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <p className="breadcrumbs"><Link href="/">Beranda</Link> / Kontak</p>
        <section>
          <h1>Hubungi Nopee Project</h1>
          <p>Berkantor di {LOCATION}.</p>
          <p>Cara tercepat menghubungi kami adalah WhatsApp. Ceritakan kebutuhan Anda dan kami akan membalas dengan langkah selanjutnya.</p>
          <p><a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a></p>
        </section>
        <section>
          <h2>Kirim pesan</h2>
          <p>Isi formulir — pesan Anda akan terbuka di WhatsApp dan siap dikirim. Tidak perlu akun atau email.</p>
          <ContactForm />
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
