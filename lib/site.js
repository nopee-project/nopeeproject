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
    name: 'Pengembangan Perangkat Lunak',
    short: 'Aplikasi dan sistem digital yang dibuat sesuai kebutuhan perusahaan Anda.',
    intro: 'Kami membangun aplikasi dan sistem digital yang sesuai dengan cara kerja perusahaan Anda — dari ide pertama sampai sistem yang dipakai tim Anda setiap hari.',
    body: 'Layanan pengembangan perangkat lunak kami mencakup seluruh proses pembuatan: pengembangan perangkat lunak khusus, integrasi sistem, API, database, dan aplikasi cloud, dengan perawatan setelah peluncuran agar sistem terus bekerja seiring perubahan bisnis Anda.',
    bullets: ['Pengembangan perangkat lunak khusus', 'Integrasi sistem', 'API dan database', 'Aplikasi cloud', 'Perawatan dan dukungan berkelanjutan'],
  },
  {
    slug: 'website-digital-platform',
    name: 'Website & Platform Digital',
    short: 'Solusi digital untuk identitas dan operasional bisnis online Anda.',
    intro: 'Website tidak hanya harus terlihat bagus — tapi juga harus mewakili bisnis Anda dan membantu menjalankannya.',
    body: 'Kami membangun website dan platform digital yang memberikan identitas online yang jelas untuk bisnis Anda dan mendukung operasional sehari-hari, dari company profile sampai platform yang bisa dipakai pelanggan dan staf Anda.',
    bullets: ['Website company profile', 'Website bisnis dan landing page', 'Platform digital untuk operasional online', 'Konten dan struktur yang ramah mesin pencari (SEO)'],
  },
  {
    slug: 'hardware-it-infrastructure',
    name: 'Hardware & Infrastruktur IT',
    short: 'Pengadaan, instalasi, konfigurasi, dan perawatan hardware perusahaan.',
    intro: 'Hardware yang andal adalah fondasi IT yang andal. Kami menyediakan, memasang, dan merawat peralatan yang menjalankan bisnis Anda.',
    body: 'Layanan hardware kami mencakup komputer, server, penyimpanan, peralatan jaringan, rak, dan sistem daya — termasuk pengadaan, instalasi, konfigurasi, integrasi, dan hardware terkelola.',
    bullets: ['Komputer, server, dan penyimpanan', 'Peralatan jaringan, rak, dan sistem daya', 'Pengadaan dan instalasi', 'Konfigurasi dan integrasi', 'Hardware terkelola dan perawatan'],
  },
  {
    slug: 'network-connectivity',
    name: 'Jaringan & Konektivitas',
    short: 'Jaringan yang dirancang dan dibangun untuk kantor, pabrik, gudang, dan cabang.',
    intro: 'Jaringan yang baik dirancang untuk tempat yang dilayaninya — bukan disalin dari template.',
    body: 'Kami merancang dan membangun jaringan untuk kantor, pabrik, gudang, dan lokasi cabang, mencakup administrasi jaringan, keamanan jaringan, dan desain infrastruktur komputer.',
    bullets: ['Desain dan implementasi jaringan', 'Jaringan kantor, pabrik, gudang, dan cabang', 'Administrasi jaringan', 'Keamanan jaringan', 'Desain infrastruktur komputer'],
  },
  {
    slug: 'cloud-server',
    name: 'Cloud & Server',
    short: 'Infrastruktur cloud dan server on-premise untuk operasional bisnis.',
    intro: 'Baik sistem Anda berada di cloud maupun di ruang server sendiri, semuanya harus disiapkan dengan benar dan dijaga agar terus berjalan.',
    body: 'Kami menyediakan infrastruktur cloud dan server on-premise untuk operasional bisnis, termasuk setup cloud, hosting, dan bare metal server.',
    bullets: ['Setup cloud dan hosting', 'Server on-premise', 'Bare metal server', 'Konfigurasi dan perawatan server'],
  },
  {
    slug: 'managed-it',
    name: 'Layanan IT Terkelola',
    short: 'Kontrak bulanan atau tahunan untuk mengelola semua kebutuhan IT Anda.',
    intro: 'Serahkan IT Anda kepada tim yang mengawasinya setiap hari, agar masalah terdeteksi sebelum menghentikan pekerjaan Anda.',
    body: 'Layanan IT terkelola kami berjalan dengan kontrak bulanan atau tahunan dan mencakup monitoring, helpdesk, perawatan, manajemen infrastruktur, manajemen insiden, dan dukungan pengguna.',
    bullets: ['Monitoring', 'Helpdesk dan dukungan pengguna', 'Perawatan', 'Manajemen infrastruktur', 'Manajemen insiden'],
  },
  {
    slug: 'data-business-solutions',
    name: 'Data & Solusi Bisnis',
    short: 'Solusi digital untuk meningkatkan efisiensi operasional perusahaan Anda.',
    intro: 'Teknologi seharusnya membuat operasional lebih sederhana dan jelas — bukan menambah pekerjaan.',
    body: 'Kami membangun solusi digital yang meningkatkan efisiensi operasional, termasuk arsitektur enterprise, ERP, business intelligence, IoT, dan transformasi digital.',
    bullets: ['Arsitektur enterprise', 'Sistem ERP', 'Business intelligence dan pelaporan', 'Solusi IoT', 'Transformasi digital'],
  },
  {
    slug: 'it-consulting',
    name: 'Konsultasi IT & Layanan Profesional',
    short: 'Konsultasi sebelum implementasi dan pengembangan sistem.',
    intro: 'Sebelum membangun, ada baiknya merencanakan dengan benar. Kami membantu Anda memutuskan apa yang harus dibangun, bagaimana cara kerjanya, dan apa yang dibutuhkan.',
    body: 'Layanan konsultasi kami mencakup pekerjaan sebelum implementasi dan pengembangan sistem: konsultasi teknis, desain sistem, perencanaan arsitektur, pengujian, dokumentasi, dan dukungan implementasi.',
    bullets: ['Konsultasi teknis', 'Desain sistem dan perencanaan arsitektur', 'Pengujian dan dokumentasi', 'Dukungan implementasi'],
  },
  {
    slug: 'smart-factory',
    name: 'Smart Factory & Industrial IoT',
    short: 'Sistem pabrik dengan sensor, kamera, dan dashboard — terbukti di pabrik es kami sendiri.',
    intro: 'Kami membangun sistem digital yang menjalankan pabrik: produksi, stok, sensor, dan pelaporan, terhubung dalam satu tempat.',
    body: 'Ini adalah sistem yang kami bangun dan jalankan di pabrik es kami sendiri. Sistem ini mencakup sistem produksi, sensor, penghitungan CCTV, dashboard, dan integrasi ERP untuk pabrik — teknologi yang terbukti dalam operasional sehari-hari, bukan hanya di atas kertas.',
    bullets: ['Sistem pencatatan produksi', 'Pelacakan penjualan dan stok', 'Penghitungan pack dengan CCTV', 'Monitoring sensor (misalnya level air)', 'Dashboard dan integrasi ERP'],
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
