export const SITE_URL = 'https://nopeeproject.web.id';
export const WA_NUMBER = '6287775508805';
export const WA_URL = `https://wa.me/${WA_NUMBER}`;
export const LOCATION = 'Green Lake City, Puri, Jakarta Barat, Indonesia';

export function whatsappUrl(message) {
  return message ? `${WA_URL}?text=${encodeURIComponent(message)}` : WA_URL;
}

export const SERVICES = [
  {
    slug: 'software-development',
    name: 'Software Development',
    short: 'Applications and digital systems built for your company\u2019s needs.',
    intro: 'We build applications and digital systems that fit the way your company actually works \u2014 from the first idea to a system your team uses every day.',
    body: 'Our software work covers the full build: custom software development, system integration, APIs, databases, and cloud applications, with maintenance after launch so the system keeps working as your business changes.',
    bullets: ['Custom software development', 'System integration', 'APIs and databases', 'Cloud applications', 'Maintenance and ongoing support'],
  },
  {
    slug: 'website-digital-platform',
    name: 'Website & Digital Platform',
    short: 'Digital solutions for your online business identity and operations.',
    intro: 'A website should do more than look good \u2014 it should represent your business and help run it.',
    body: 'We build websites and digital platforms that give your business a clear online identity and support day-to-day operations, from company profiles to platforms your customers and staff can use.',
    bullets: ['Company profile websites', 'Business websites and landing pages', 'Digital platforms for online operations', 'Content and structure built for search (SEO)'],
  },
  {
    slug: 'hardware-it-infrastructure',
    name: 'Hardware & IT Infrastructure',
    short: 'Procurement, installation, configuration, and maintenance of company hardware.',
    intro: 'Reliable hardware is the foundation of reliable IT. We supply, install, and look after the equipment your business runs on.',
    body: 'Our hardware services cover computers, servers, storage, networking equipment, racks, and power systems \u2014 including procurement, installation, configuration, integration, and managed hardware.',
    bullets: ['Computers, servers, and storage', 'Networking equipment, racks, and power systems', 'Procurement and installation', 'Configuration and integration', 'Managed hardware and maintenance'],
  },
  {
    slug: 'network-connectivity',
    name: 'Network & Connectivity',
    short: 'Networks designed and built for offices, factories, warehouses, and branches.',
    intro: 'A good network is designed for the place it serves \u2014 not copied from a template.',
    body: 'We design and implement networks for offices, factories, warehouses, and branch locations, covering network administration, network security, and computer infrastructure design.',
    bullets: ['Network design and implementation', 'Office, factory, warehouse, and branch networks', 'Network administration', 'Network security', 'Computer infrastructure design'],
  },
  {
    slug: 'cloud-server',
    name: 'Cloud & Server Services',
    short: 'Cloud infrastructure and on-premise servers for business operations.',
    intro: 'Whether your systems live in the cloud or in your own server room, they need to be set up properly and kept running.',
    body: 'We provide cloud infrastructure and on-premise servers for business operations, including cloud setup, hosting, and bare metal servers.',
    bullets: ['Cloud setup and hosting', 'On-premise servers', 'Bare metal servers', 'Server configuration and maintenance'],
  },
  {
    slug: 'managed-it',
    name: 'Managed IT Services',
    short: 'Monthly or annual contracts to manage all of your IT needs.',
    intro: 'Hand your IT to a team that watches it every day, so problems are caught before they stop your work.',
    body: 'Our managed IT services run on monthly or annual contracts and cover monitoring, helpdesk, maintenance, infrastructure management, incident management, and ongoing end-user support.',
    bullets: ['Monitoring', 'Helpdesk and end-user support', 'Maintenance', 'Infrastructure management', 'Incident management'],
  },
  {
    slug: 'data-business-solutions',
    name: 'Data & Business Solutions',
    short: 'Digital solutions to improve your company\u2019s operational efficiency.',
    intro: 'Technology should make operations simpler and clearer \u2014 not add more work.',
    body: 'We build digital solutions that improve operational efficiency, including enterprise architecture, ERP, business intelligence, IoT, and digital transformation.',
    bullets: ['Enterprise architecture', 'ERP systems', 'Business intelligence and reporting', 'IoT solutions', 'Digital transformation'],
  },
  {
    slug: 'it-consulting',
    name: 'IT Consulting & Professional Services',
    short: 'Consulting before implementation and system development.',
    intro: 'Before you build, it pays to plan properly. We help you decide what to build, how it should work, and what it will take.',
    body: 'Our consulting covers the work before implementation and system development: technical consulting, system design, architecture planning, testing, documentation, and implementation support.',
    bullets: ['Technical consulting', 'System design and architecture planning', 'Testing and documentation', 'Implementation support'],
  },
  {
    slug: 'smart-factory',
    name: 'Smart Factory & Industrial IoT',
    short: 'Factory systems with sensors, cameras, and dashboards \u2014 proven in our own ice factory.',
    intro: 'We build the digital systems that run a factory: production, stock, sensors, and reporting, connected in one place.',
    body: 'This is the system we built and run in our own ice factory. It covers production systems, sensors, CCTV counting, dashboards, and ERP integration for factories \u2014 technology proven in daily operation, not just on paper.',
    bullets: ['Production logging systems', 'Sales and stock tracking', 'CCTV pack counting', 'Sensor monitoring (for example water level)', 'Dashboards and ERP integration'],
  },
];

export function serviceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}

export function pageMeta({ title, description, path, image }) {
  return {
    title,
    description,
    alternates: { canonical: SITE_URL + path },
    openGraph: {
      title,
      description,
      url: SITE_URL + path,
      siteName: 'Nopee Project',
      type: 'website',
      images: [{ url: SITE_URL + (image || '/logo.webp'), alt: 'Nopee Project' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE_URL + (image || '/logo.webp')],
    },
  };
}
