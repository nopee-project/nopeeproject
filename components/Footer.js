import Link from 'next/link';
import { WA_URL, LOCATION } from '../lib/site';

// NOTE: logo is a temporary placeholder — it will be replaced later.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand"><img src="/logo.webp" alt="Nopee Project logo" width="32" height="32" />Nopee Project</p>
          <p>IT services by a small, hands-on team.<br />{LOCATION}</p>
        </div>
        <div>
          <p><strong>Services</strong></p>
          <p><Link href="/services/software-development">Software Development</Link><br /><Link href="/services/website-digital-platform">Website &amp; Digital Platform</Link><br /><Link href="/services/managed-it">Managed IT Services</Link><br /><Link href="/services/smart-factory">Smart Factory &amp; Industrial IoT</Link></p>
        </div>
        <div>
          <p><strong>Contact</strong></p>
          <p><a href={WA_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a><br /><Link href="/contact">Contact page</Link><br />{LOCATION}</p>
        </div>
      </div>
      <div className="wrap"><p>&copy; {new Date().getFullYear()} Nopee Project. All rights reserved.</p></div>
    </footer>
  );
}
