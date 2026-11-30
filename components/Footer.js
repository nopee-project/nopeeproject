import Link from 'next/link';
import { WA_URL, LOCATION } from '../lib/site';

// NOTE: logo is a temporary placeholder — it will be replaced later.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand"><img src="/logo.webp" alt="Logo Nopee Project" width="32" height="32" />Nopee Project</p>
          <p>Layanan IT oleh tim kecil yang hands-on.<br />{LOCATION}</p>
        </div>
        <div>
          <p><strong>Layanan</strong></p>
          <p><Link href="/services/software-development">Pengembangan Perangkat Lunak</Link><br /><Link href="/services/website-digital-platform">Website &amp; Platform Digital</Link><br /><Link href="/services/managed-it">Layanan IT Terkelola</Link><br /><Link href="/services/smart-factory">Smart Factory &amp; Industrial IoT</Link></p>
        </div>
        <div>
          <p><strong>Kontak</strong></p>
          <p><a href={WA_URL} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a><br /><Link href="/contact">Halaman kontak</Link><br />{LOCATION}</p>
        </div>
      </div>
      <div className="wrap"><p>&copy; {new Date().getFullYear()} Nopee Project. Semua hak dilindungi.</p></div>
    </footer>
  );
}
