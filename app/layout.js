import './globals.css';
import { SITE_URL } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Nopee Project — Layanan IT di Jakarta Barat', template: '%s | Nopee Project' },
  description: 'Nopee Project menyediakan layanan IT di Jakarta Barat: pengembangan perangkat lunak, website, hardware, jaringan, cloud & server, layanan IT terkelola, solusi data, konsultasi, dan sistem smart factory.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Nopee Project', url: SITE_URL, images: [{ url: SITE_URL + '/logo.webp', alt: 'Nopee Project' }] },
  twitter: { card: 'summary_large_image', images: [SITE_URL + '/logo.webp'] },
  robots: { index: true, follow: true },
  icons: { icon: '/logo.webp' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
