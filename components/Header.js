import Link from 'next/link';
import { WA_URL } from '../lib/site';

// NOTE: logo is a temporary placeholder — user did not like the current
// logo; it will be replaced later. Do not polish logo sizing/colors.
export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand"><img src="/logo.webp" alt="Nopee Project logo" width="40" height="40" />Nopee Project</Link>
        <nav aria-label="Navigasi utama">
          <Link href="/">Beranda</Link>
          <Link href="/services">Layanan</Link>
          <Link href="/solutions/smart-factory">Smart Factory</Link>
          <Link href="/about">Tentang</Link>
          <Link href="/contact">Kontak</Link>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
