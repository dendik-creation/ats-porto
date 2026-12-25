import type { ProjectsStrings } from '../../ui.types';

const projects: ProjectsStrings = {
  stackAria: (name) => `${name} teknologi`,
  linksAria: (name) => `${name} tautan`,
  backToWork: 'Semua karya',
  gallery: 'Galeri',
  galleryAria: (name) => `Tangkapan layar ${name}`,
  screenshotAlt: (name, index, total) => `${name}, tangkapan layar ${index} dari ${total}`,
  openScreenshotAria: (alt) => `Buka ${alt}, perbesar`,
  projectCount: (num, total) => `Proyek ${num} / ${total}`,
  builtWith: 'Dibangun dengan',
  facts: { role: 'Peran', focus: 'Fokus', shipped: 'Dirilis', stack: 'Teknologi' },
  focusMobile: 'Web & mobile',
  focusWeb: 'Aplikasi web',
  techCount: (n) => `${n} teknologi`,
  seeItLive: 'Lihat langsung',
  linkLabels: { repo: 'Lihat kode sumber', live: 'Buka proyek', playStore: 'Buka di Google Play' },
  projectNav: 'Navigasi proyek',
  previous: 'Sebelumnya',
  next: 'Berikutnya',
  startConversation: 'Mulai percakapan',
  lightbox: { title: 'Pratinjau gambar', close: 'Tutup pratinjau', loadError: 'Gambar tidak bisa dimuat.' },
  viewAllCta: 'Lihat semua proyek',
  all: {
    title: 'Semua proyek',
    kicker: (count) => `${count} proyek, lengkap`,
    seoDescription: "Semua proyek yang telah dirilis Dendi' Setiawan — build web, mobile, dan interaktif, lengkap dengan tangkapan layar dan detail teknologi.",
    backHome: 'Kembali ke beranda',
  },
};

export default projects;
