import type { CertificationsStrings } from '../../ui.types';

const certifications: CertificationsStrings = {
  list: {
    title: 'Awards & certifications',
    awards: 'Awards',
    certifications: 'Certifications',
    viewAll: 'View all',
    backHome: 'Back to portfolio',
    backToArchive: 'Back to awards & certifications',
    seoDescription: "Awards and certifications earned by Dendi' Setiawan, with issuers, dates, and supporting documents.",
  },
  credentialIdLabel: 'ID',
  verifyCredential: 'Verify credential',
  typeCertification: 'Certification',
  typeAward: 'Award',
  openImageAria: (name) => `Open certificate image: ${name}`,
  imageAlt: (name) => `Certificate image for ${name}`,
  lightboxName: 'Certifications & Awards',
};

export default certifications;
