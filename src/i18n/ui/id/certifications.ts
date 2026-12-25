import type { CertificationsStrings } from '../../ui.types';

const certifications: CertificationsStrings = {
  list: {
    title: 'Penghargaan & sertifikasi',
    awards: 'Penghargaan',
    certifications: 'Sertifikasi',
    viewAll: 'Lihat semua',
    backHome: 'Kembali ke portofolio',
    backToArchive: 'Kembali ke penghargaan & sertifikasi',
    seoDescription: "Daftar penghargaan dan sertifikasi Dendi' Setiawan, beserta penerbit, tanggal, dan dokumen pendukung.",
  },
  credentialIdLabel: 'ID',
  verifyCredential: 'Verifikasi kredensial',
  typeCertification: 'Sertifikasi',
  typeAward: 'Penghargaan',
  openImageAria: (name) => `Buka gambar sertifikat: ${name}`,
  imageAlt: (name) => `Gambar sertifikat untuk ${name}`,
  lightboxName: 'Sertifikasi & Penghargaan',
};

export default certifications;
