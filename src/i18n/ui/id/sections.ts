import type { SectionsStrings } from '../../ui.types';

const sections: SectionsStrings = {
  about: { title: 'Tentang', kicker: 'Siapa / Di mana' },
  skills: { title: 'Keahlian', kicker: 'Yang saya gunakan' },
  projects: { title: 'Karya pilihan', kicker: (count) => `${count} proyek` },
  experience: { title: 'Pengalaman', kicker: 'Tempat saya berkarya' },
  volunteer: { title: 'Relawan', kicker: 'Di luar pekerjaan' },
  certifications: { title: 'Sertifikasi & Penghargaan', kicker: 'Keahlian terverifikasi, karya yang diakui' },
  languages: { title: 'Bahasa', kicker: 'Cara saya berkomunikasi' },
  contact: { title: 'Yuk, bikin sesuatu bareng', kicker: 'Hubungi saya' },
};

export default sections;
