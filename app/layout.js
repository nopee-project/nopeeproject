import './globals.css';
import { SITE_URL } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Nopee Project — IT Services in Jakarta Barat', template: '%s | Nopee Project' },
  description: 'Nopee Project provides IT services in Jakarta Barat: software development, websites, hardware, networks, cloud & servers, managed IT, data solutions, consulting, and smart factory systems.',
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Nopee Project', url: SITE_URL, images: [{ url: SITE_URL + '/logo.webp', alt: 'Nopee Project' }] },
  twitter: { card: 'summary_large_image', images: [SITE_URL + '/logo.webp'] },
  robots: { index: true, follow: true },
  icons: { icon: '/logo.webp' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
