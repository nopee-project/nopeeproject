import Link from 'next/link';

const PATHS = {
  'software-development': 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  'website-digital-platform': 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18',
  'hardware-it-infrastructure': 'M4 4h16v6H4zM4 14h16v6H4zM7 7h.01M7 17h.01',
  'network-connectivity': 'M12 12h.01M8.5 15.5a5 5 0 0 1 7 0M5.6 18.4a9 9 0 0 1 12.8 0M12 12v9',
  'cloud-server': 'M7 18a5 5 0 1 1 1.2-9.8A6 6 0 0 1 20 11a4.5 4.5 0 0 1-1 7H7z',
  'managed-it': 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4',
  'data-business-solutions': 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  'it-consulting': 'M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8zM8 11h8M8 15h5',
  'smart-factory': 'M3 21V10l6 4v-4l6 4V5h6v16H3zM7 17h.01M12 17h.01M17 17h.01',
};

export default function ServiceCard({ service }) {
  return (
    <Link href={`/services/${service.slug}`} className="card">
      <div className="icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d={PATHS[service.slug]} /></svg>
      </div>
      <h3>{service.name}</h3>
      <p>{service.short}</p>
    </Link>
  );
}
