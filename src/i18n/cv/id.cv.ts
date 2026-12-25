// Indonesian CV content, aligned with the English source.
// project slugs/order (enforced at build time by ../index.ts's drift check).
// Proper nouns (product names, company names, tech/keyword names, official
// certificate titles, URLs) are intentionally left untranslated.
import type { CV } from '../../data/cv';

export const cv: CV = {
  basics: {
    name: "Dendi' Setiawan",
    siteName: "Dendi' Creation",
    label: 'Fullstack Developer',
    email: 'business@dendikcreation.dev',
    url: 'https://dendikcreation.dev',
    cvUrl: 'https://drive.google.com/file/d/1IC-G5b8WJTjGduhHqbUdW04bh5lSSKqL/view?usp=sharing',
    summary:
      'Fullstack developer dengan empat tahun pengalaman membangun produk web dan mobile. Menangani desain database, API, antarmuka pengguna, dan deployment dengan Laravel, Go, Node.js, Vue, Next.js, Astro, dan Flutter. Pengalaman mencakup sistem bisnis, aplikasi layanan publik, dan produk pembelajaran interaktif.',
    seoDescription:
      "Dendi' Setiawan adalah fullstack developer dari Indonesia yang berpengalaman membangun produk web dan mobile.",
    location: { city: 'Kudus', countryCode: 'ID', region: 'Jawa Tengah' },
    profiles: [
      { network: 'GitHub', username: 'dendik-creation', url: 'https://github.com/dendik-creation' },
      { network: 'LinkedIn', username: 'dendi-setiawan', url: 'https://www.linkedin.com/in/dendi-setiawan/' },
      { network: 'Upwork', username: 'dendik_creation', url: 'https://www.upwork.com/freelancers/~019a1d14923d5e4999?mp_source=share' },
      { network: 'Fiverr', username: 'dendik_creation', url: 'https://www.fiverr.com/dendik_creation' },
    ],
  },
  work: [
    {
    slug: 'bi-booster',
    name: 'BI Booster',
    logo: '',
    position: 'Chief Technology Officer',
    location: 'Jawa Tengah, Indonesia',
    startDate: '2026-03',
    endDate: 'Present',
    summary: 'Memimpin arsitektur sistem inti, pengembangan platform SaaS, dan infrastruktur DevOps untuk website builder otomatis bagi UMKM Indonesia.',
    highlights: [
    'Merancang arsitektur inti dengan Next.js, TypeScript, Prisma, PostgreSQL, Redis, dan BullMQ untuk pembuatan website yang terstruktur dan asynchronous.',
    'Membangun workflow DeepSeek API yang mengubah profil bisnis terstruktur menjadi website statis siap publikasi.',
    'Mengelola infrastruktur deployment berbasis Docker dan Caddy, termasuk konfigurasi domain, reverse proxy, dan integrasi Cloudflare.',
    'Menyiapkan job Redis dan BullMQ untuk menjalankan proses pembuatan website.'
    ],
    keywords: [
    'Next.js',
    'TypeScript',
    'Prisma',
    'PostgreSQL',
    'Redis',
    'BullMQ',
    'DeepSeek API',
    'Caddy',
    'Docker',
    'Cloudflare'
    ]
    },
    {
      slug: 'freelance',
      name: 'Freelance',
      logo: '',
      position: 'Software Engineer Freelance',
      location: 'Remote',
      startDate: '2025-07',
      endDate: 'Present',
      summary: 'Membangun dan merilis aplikasi web serta mobile untuk klien, dari layanan backend dan antarmuka hingga deployment.',
      highlights: [
        'Merancang skema database, membangun REST API, dan membuat antarmuka responsif untuk aplikasi klien.',
        'Men-deploy aplikasi fullstack dengan Node.js, Go, dan teknologi web sesuai kebutuhan proyek.'
      ],
      keywords: ['Laravel', 'Go', 'Node.js', 'React', 'Vue', 'Flutter', 'Docker', 'Next.js']
    },
    {
      slug: 'innovasia',
      name: 'PT. Innovasia Inovasi Indonesia',
      logo: '',
      position: 'Fullstack Developer, Freelance Remote',
      location: 'Jawa Barat, Indonesia',
      startDate: '2024-07',
      endDate: '2025-07',
      summary:
        'Membangun software bisnis untuk pemasaran produk dan penyaluran dana amal melalui WhatsApp Business.',
      highlights: [
        'Merilis kustomisasi template serta integrasi Meta WhatsApp API, Biteship, dan JNE untuk pemesanan dan pengiriman.',
        'Membangun alur broadcast yang menghubungkan pelanggan dan penjual melalui WhatsApp.',
        'Menangani model data, REST API, integrasi pihak ketiga, dan antarmuka operator.',
      ],
      keywords: ['Laravel', 'PHP', 'Vue', 'Meta WhatsApp API', 'Biteship', 'JNE Shipping API'],
    },
    {
      slug: 'pura-group',
      name: 'PT. Pura Group Indonesia',
      logo: '',
      position: 'Fullstack Developer & Database Administrator, Magang',
      location: 'Jawa Tengah, Indonesia',
      startDate: '2024-02',
      endDate: '2024-05',
      summary: 'Mengembangkan aplikasi bisnis yang berjalan berdampingan dengan sistem yang sudah ada.',
      highlights: [
        'Membangun aplikasi manajemen data karyawan dengan PowerBuilder dan Oracle, termasuk administrasi database langsung.',
        'Mengembangkan sistem audit mutu internal dengan Laravel dan React untuk menjalankan serta merangkum audit per pengguna.',
      ],
      keywords: ['Laravel', 'React', 'Oracle', 'PowerBuilder', 'MySQL'],
    },
    {
      slug: 'humanika-mitra-solusi',
      name: 'PT. Humanika Mitra Solusi',
      logo: '',
      position: 'Fullstack Developer, Magang',
      location: 'Jawa Tengah, Indonesia',
      startDate: '2023-06',
      endDate: '2023-08',
      summary: 'Mengembangkan aplikasi web untuk kebutuhan bisnis.',
      highlights: [
        'Membangun aplikasi voting Pilih Dhewe dengan integrasi REST API.',
        'Mengerjakan skema database, API backend, dan panel admin.',
      ],
      keywords: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    },
  ],
  volunteer: [
    {
      organization: 'Pemburu Lomba Skadaku',
      position: 'Pemburu',
      location: 'Kudus, Indonesia',
      startDate: '2023-02',
      endDate: '2024-07',
      summary: 'Mengikuti lomba teknologi untuk mengembangkan pengalaman teknis dan pemahaman industri.',
    highlights: [
        'Mengikuti lomba teknologi yang relevan dengan praktik industri.',
        'Berbagi pengalaman dan pengetahuan lomba dengan rekan.'
      ]
    },
    {
      organization: 'Muria Computer Club',
      position: 'Edukator / Juri Lomba ',
      location: 'Kudus, Indonesia',
      startDate: '2025-05',
      endDate: 'Present',
      summary: 'Mengajar dan membimbing anggota dalam pengembangan web praktis.',
      highlights: [
        'Mengadakan sesi pelatihan Laravel.',
        'Membimbing anggota melalui praktik alur kerja pengembangan dan arsitektur perangkat lunak.',
        'Berperan sebagai juri kompetisi "Vibe Coding", tempat mahasiswa tahun pertama mengembangkan proyek dengan Google AI Studio.'
      ]
    }
  ],
  skills: [
    { name: 'Frontend', keywords: ['TypeScript', 'Next.js', 'Astro', 'Vue', 'React', 'Flutter', 'shadcn/ui'] },
    { name: 'Backend', keywords: ['PHP', 'Laravel', 'Django', 'Node.js', 'Go', 'Bun', 'Prisma', 'Drizzle'] },
    { name: 'Database', keywords: ['MySQL', 'PostgreSQL', 'SQLite', 'Oracle'] },
    { name: 'Cloud', keywords: ['AWS', 'Firebase', 'FCM', 'Pusher', 'Digital Ocean', 'Nginx', 'Caddy'] },
    { name: 'Game Engine', keywords: ['Godot', 'Construct 3'] },
    { name: 'Tools', keywords: ['Git', 'Figma', 'WordPress', 'Docker', 'Obsidian', 'Notion', 'Claude'] },
  ],
  projects: [
    {
      slug: 'get-the-matrix',
      isPin: false,
      name: 'Get The Matrix',
      cardDescription: 'Latihan matriks interaktif untuk web dan mobile.',
      description:
        'Proyek pembelajaran oleh tiga orang yang mengubah materi matriks menjadi latihan interaktif singkat untuk web dan mobile.',
      seoDescription:
        'Get The Matrix adalah game pembelajaran matriks untuk web dan mobile yang dibuat dengan Construct 3 oleh tim tiga orang.',
      date: '2022-11',
      role: 'Programmer Game',
      images: [
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-1.png",
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-2.png",
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-3.png"
      ],
      keywords: ['Construct 3', 'Figma', 'Adobe Illustrator', 'Game Development', 'Educational Gamification'],
      links: { repo: 'https://github.com/dendik-creation/get-the-matrix', live: 'https://get-the-matrix.projectmendoan.my.id/' },
    },
    {
      slug: 'gamelaneka',
      isPin: false,
      name: 'Gamelaneka',
      cardDescription: 'Kenali dan dengarkan gamelan Jawa.',
      detailSummary: 'Pengenalan interaktif alat musik dan bunyi gamelan Jawa.',
      screenshotCaption: 'Pustaka ini menampilkan bunyi dan informasi tentang setiap alat musik.',
      description:
        'Siswa dapat mendengarkan bunyi bonang, demung, dan gambang serta membaca sejarah gamelan Jawa. Latihan mencocokkan gambar membantu mereka mengenali setiap alat musik.',
      seoDescription:
        'Gamelaneka adalah aplikasi pembelajaran interaktif tentang gamelan Jawa dengan audio instrumen dan materi sejarah.',
      date: '2023-11',
      role: 'Desain & Build Interaktif',
      keywords: ['Construct 3', 'Figma', 'Adobe Illustrator', 'Interactive Audio', 'Multimedia Learning'],
      links: { live: 'https://gamelaneka.projectmendoan.my.id', repo: "https://github.com/dendik-creation/gamelaneka" },
      images: [
        "/projects/gamelaneka/1.webp",
        "/projects/gamelaneka/2.webp",
        "/projects/gamelaneka/3.webp",
        "/projects/gamelaneka/4.webp",
      ],
    },
    {
      slug: 'audit-mutu-internal-system',
      isPin: false,
      name: 'Audit Mutu Internal System',
      cardDescription: 'Aplikasi web untuk menjalankan audit per pengguna dan meninjau hasilnya.',
      description:
        'Sistem audit mutu internal untuk menjalankan audit per pengguna dan meninjau hasilnya, dibangun dengan Laravel, React, Oracle, dan REST API.',
      seoDescription:
        'Audit Mutu Internal System adalah aplikasi Laravel dan React untuk pelaksanaan audit mutu internal per pengguna.',
      date: '2024-05',
      role: 'Fullstack, Laravel + React',
      keywords: [
        'Laravel',
        'React',
        'Oracle',
        'REST API'
      ],
      links: { repo: '', live: '' },
    },
    {
      slug: 'family-care-stunting',
      isPin: false,
      name: 'Family Care Stunting',
      cardDescription: 'Aplikasi asesmen stunting dan pembelajaran bagi keluarga.',
      description:
        'Aplikasi kesehatan masyarakat untuk pencatatan dan penilaian data terkait stunting, dengan modul pembelajaran digital bagi keluarga.',
      seoDescription:
        'Family Care Stunting adalah aplikasi Flutter dan Laravel untuk pencatatan asesmen dan distribusi modul pembelajaran.',
      date: '2024-09',
      role: 'Solo Fullstack, mobile + backend',
      keywords: ['Laravel', 'MySQL', 'PHP', 'Flutter', 'Public Health Tracking'],
      images: [
        "/projects/family-care-stunting/1.webp",
        "/projects/family-care-stunting/2.webp",
        "/projects/family-care-stunting/3.webp",
        "/projects/family-care-stunting/4.webp",
      ],
      links: { playStore: 'https://play.google.com/store/apps/details?id=com.dendikcreation.familycarestunting' },
    },
    {
      slug: 'tree-smart-coach',
      isPin: true,
      name: 'Tree Smart Coach',
      cardDescription: 'Pemantauan sekolah untuk pengawas madrasah.',
      description:
        'Sistem monitoring untuk Kemenag Kudus yang membantu pengawas madrasah mencatat tinjauan dan menindaklanjuti data sekolah.',
      seoDescription:
        'Tree Smart Coach adalah sistem monitoring Laravel dan Flutter untuk pengawasan madrasah di Kemenag Kudus.',
      date: '2024-10',
      role: 'Solo Fullstack, Laravel API + Flutter app',
      keywords: ['Laravel', 'MySQL', 'PHP', 'Flutter', 'FCM', 'Pusher', 'Digital Reporting'],
      images: [
        "/projects/tree-smart-coach/1.webp",
        "/projects/tree-smart-coach/2.webp",
        "/projects/tree-smart-coach/3.webp",
        "/projects/tree-smart-coach/4.webp",
      ],
      links: { playStore: 'https://play.google.com/store/apps/details?id=com.dendikcreation.treesmartcoach' },
    },
    {
      slug: 'snumaku-pkwu',
      isPin: true,
      name: 'SNUMAKU PKWU',
      cardDescription: 'Belajar kewirausahaan untuk siswa SMK.',
      description:
        'Aplikasi pembelajaran di Google Play untuk kelas kewirausahaan SMK, mencakup perencanaan, validasi, produksi, dan pemasaran.',
      seoDescription:
        'SNUMAKU PKWU adalah aplikasi Google Play untuk pembelajaran kewirausahaan SMK yang dibangun dengan Godot.',
      date: '2025-12',
      role: 'Lead Developer Interaktif',
      keywords: ['Godot', 'Figma', 'UI/UX Design', 'Interactive Multimedia'],
      images: [
        "/projects/snumaku-pkwu/1.webp",
        "/projects/snumaku-pkwu/2.webp",
        "/projects/snumaku-pkwu/3.webp",
        "/projects/snumaku-pkwu/4.webp",
      ],
      links: { playStore: 'https://play.google.com/store/apps/details?id=com.dendikcreation.snumakupkwu' },
    },
    {
      slug: 'keras',
      isPin: true,
      name: 'KeRaS.',
      cardDescription: 'Penyusun jadwal kuliah.',
      detailSummary: 'Penyusun jadwal kuliah untuk merencanakan semester sebelum pengisian KRS dibuka.',
      screenshotCaption: 'Daftar mata kuliah dan jadwal mingguan dalam satu tampilan.',
      description:
        'Mahasiswa dapat melihat pilihan kelas dan menyusunnya di jadwal mingguan sebelum mengirim permintaan KRS. KeRaS adalah PWA open-source yang membaca data kuliah dari portal kampus dan berjalan tanpa database aplikasi.',
      seoDescription:
        'KeRaS adalah PWA open-source untuk pengisian KRS dengan scraping portal tanpa database aplikasi.',
      date: '2026-01',
      role: 'Kreator & Lead Engineer',
      keywords: [
        'Next.js',
        'TypeScript',
        'Bun',
        'PostHog',
        'Docker',
        'Cloudflare',
        'Redis'
      ],
      images: [
        "/projects/keras/1.webp",
        "/projects/keras/2.webp",
        "/projects/keras/3.webp",
        "/projects/keras/4.webp",
        "/projects/keras/5.webp",
      ],
      links: { repo: 'https://github.com/dendik-creation/keras', live: 'https://keras.dendikcreation.dev' },
    },
    {
      slug: 'bi-booster',
      isPin: true,
      name: 'Bi Booster',
      cardDescription: 'Pembuat website untuk UMKM.',
      detailSummary: 'Pembuat website untuk UMKM Indonesia.',
      screenshotCaption: 'Editor menampilkan situs yang dihasilkan berdampingan dengan kontrol tata letak.',
      description:
        'Aplikasi ini menggunakan LLM untuk mengubah profil bisnis terstruktur menjadi situs statis secara bertahap. Saya merancang sistem inti dan mengerjakan alur pembuatan situs, orkestrasi job, serta infrastruktur deployment.',
      seoDescription:
        'Bi Booster adalah SaaS pembuat website untuk UMKM Indonesia dengan profil bisnis terstruktur dan alur kerja LLM.',
      date: '2026-03',
      role: 'Arsitek Core System & DevOps',
      keywords: [
        'Next.js',
        'TypeScript',
        'Prisma',
        'PostgreSQL',
        'Redis',
        'BullMQ',
        'DeepSeek API',
        'Caddy',
        'Docker',
        'Cloudflare',
      ],
      images: [
        "/projects/bi-booster/1.webp",
        "/projects/bi-booster/2.webp",
        "/projects/bi-booster/3.webp",
        "/projects/bi-booster/4.webp",
        "/projects/bi-booster/5.webp",
        "/projects/bi-booster/6.webp",
      ],
      links: { live: 'https://bibooster.id' },
    },
    {
      "slug": "anatoquest",
      "isPin": false,
      "name": "AnatoQuest - Penjelajah Tubuh Manusia",
      "cardDescription": "Game anatomi dan fisiologi untuk siswa SMK bidang kesehatan.",
      "description": "Game edukasi web untuk membantu siswa SMK Kelas X program Layanan Kesehatan mempelajari anatomi, fisiologi, dan hubungan antara struktur dan fungsi tubuh. Siswa dapat merasakan menggabungkan eksplorasi organ, visualisasi proses tubuh, studi kasus, aktivitas interaktif, kuis, serta umpan balik langsung.",
      "seoDescription": "AnatoQuest adalah game edukasi anatomi dan fisiologi berbasis web yang dirancang dengan pengalaman belajar interaktif, studi kasus, dan visualisasi organ untuk siswa SMK bidang Layanan Kesehatan.",
      "date": "2026-09",
      "role": "Solo Game Design and Developer",
      "images": [
        "/projects/anatoquest/1.webp",
        "/projects/anatoquest/2.webp",
        "/projects/anatoquest/3.webp",
        "/projects/anatoquest/4.webp",
        "/projects/anatoquest/5.webp",
        "/projects/anatoquest/6.webp",
        "/projects/anatoquest/7.webp",
        "/projects/anatoquest/8.webp",
      ],
      "keywords": ["React", "Vite", "Phaser 3", "Game Edukasi", "Anatomi dan Fisiologi", "Multimedia Interaktif"],
      "links": {
        "repo": "https://github.com/dendik-creation/anatoquest",
        "live": "https://anatoquest.dendikcreation.dev"
      }
    },
    {
      "slug": "e-drawlab",
      "isPin": false,
      "name": "E-DrawLab - Desain CAD Elektronika",
      "cardDescription": "Lab virtual untuk desain sirkuit dan PCB.",
      "detailSummary": "Lab virtual untuk mempelajari bagaimana rangkaian menjadi papan sirkuit.",
      "screenshotCaption": "Pengaturan ukuran dan ruang bebas papan di simulator casing.",
      "description": "Konsep laboratorium maya interaktif untuk pembelajaran gambar teknik elektronika dan desain CAD. Pengalaman belajar dirancang dalam tiga tahap berurutan: menyusun skema rangkaian, merancang jalur PCB, lalu memeriksa kecocokan desain casing 3D.",
      "seoDescription": "E-DrawLab adalah proyek laboratorium maya untuk pembelajaran CAD elektronika yang menghubungkan desain skema, jalur PCB, dan casing melalui simulasi interaktif dan umpan balik langsung.",
      "date": '2026-07',
      "role": 'Game Developer',
      "images": [
        "/projects/e-drawlab/1.webp",
        "/projects/e-drawlab/2.webp",
        "/projects/e-drawlab/3.webp",
        "/projects/e-drawlab/4.webp",
        "/projects/e-drawlab/5.webp",
        "/projects/e-drawlab/6.webp",
      ],
      "keywords": ["React", "TypeScript", "Vite", "CAD Elektronika", "PCB", "PWA", "Offline-First", "Pembelajaran Interaktif"],
      "links": {
        "repo": "https://github.com/dendik-creation/e-drawlab",
        "live": "https://edrawlab.dendikcreation.dev"
      }
    },
    {
      "slug": "sterilab",
      "isPin": false,
      "name": "SteriLab",
      "cardDescription": "Lab virtual untuk berlatih mikrobiologi pangan.",
      "description": "Laboratorium maya berbasis web untuk siswa SMK Kelas X bidang Agribisnis Pengolahan Hasil Pertanian. Siswa berperan sebagai analis mikrobiologi pangan, berlatih prosedur laboratorium melalui tahapan interaktif, meninjau bukti simulasi, lalu mengambil keputusan berdasarkan bukti.",
      "seoDescription": "SteriLab adalah laboratorium maya interaktif untuk pembelajaran mikrobiologi pangan, teknik aseptik, keselamatan kerja, dan pengelolaan limbah laboratorium.",
      "date": '2026-08',
      "role": 'Game Developer',
      "images": [
        "/projects/sterilab/1.webp",
        "/projects/sterilab/2.webp",
        "/projects/sterilab/3.webp",
        "/projects/sterilab/4.webp",
        "/projects/sterilab/5.webp",
        "/projects/sterilab/6.webp",
      ],
      "keywords": ["React", "TypeScript", "Vite", "Phaser 3", "Mikrobiologi Pangan", "Teknik Aseptik", "Laboratorium Maya", "PWA"],
      "links": {
        "repo": "https://github.com/dendik-creation/sterilab",
        "live": "https://sterilab.dendikcreation.dev"
      }
    }
  ],
  certificates: [
    { slug: 'aws-club-competition', type: 'award', name: 'Juara 1, Kompetisi AWS Club', issuer: 'Jawa Tengah', date: '2023-11', detailSummary: 'Juara pertama untuk proyek website sekolah di Jawa Tengah.', summary: 'Membangun website profil sekolah untuk kegiatan dan administrasi dengan WordPress, lalu mengonversinya menjadi situs statis melalui plugin WordPress.', image: '/static/certifications/awards/1st_aws_project.webp' },
    { slug: 'lks-web-technologies', type: 'award', name: 'Juara 3, LKS Web Technologies', issuer: 'Kabupaten Batang', date: '2023-05', detailSummary: 'Juara ketiga dalam Lomba Kompetensi Siswa tingkat Jawa Tengah.', summary: 'Kompetisi web technologies tingkat provinsi yang mencakup tugas HTML5, CSS, JavaScript, dan PHP native, game clone Plants vs. Zombies, serta REST API pencari kerja dengan Laravel dan Vue.', image: '/static/certifications/awards/3rd_province_web_tech.webp' },
    { slug: 'aws-cloud-gen-ai', type: 'certification', name: 'Belajar Dasar Cloud dan Gen AI di AWS', issuer: 'Dicoding', date: '2026-04-16', endDate: '2029-04-16', detailSummary: 'Penyelesaian kelas Dicoding tentang dasar cloud AWS dan AI generatif.', summary: 'Dasar-dasar AWS Cloud dan prompt engineering AI generatif.', credentialId: '53XE1QNMVZRN', url: 'https://www.dicoding.com/certificates/53XE1QNMVZRN', image: '/static/certifications/certificate/dicoding_cloud_gen_ai.webp' },
    { slug: 'spec-driven-development-kiro', type: 'certification', name: 'Spec-Driven Development dengan Kiro', issuer: 'Dicoding', date: '2026-04-13', endDate: '2029-04-13', detailSummary: 'Penyelesaian kelas Dicoding tentang pengembangan backend berbasis spesifikasi.', summary: 'Desain dan dokumentasi API backend berbasis spec dengan alat pengembangan modern.', credentialId: 'GRX5WOM4KZ0M', url: 'https://www.dicoding.com/certificates/GRX5WOM4KZ0M', image: '/static/certifications/certificate/dicoding_kiro_sdd.webp' },
    { slug: 'microsoft-office-specialist-excel', type: 'certification', name: 'Microsoft Office Specialist - Excel 2019', issuer: 'Microsoft', date: '2026', summary: 'Pemodelan spreadsheet tingkat lanjut dan analisis data.', credentialId: 'wNMEx-2FNW', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx', image: '/static/certifications/certificate/microsoft_office_specialsit.webp' },
    { slug: 'junior-web-programmer', type: 'certification', name: 'Junior Web Programmer (BNSP)', issuer: 'LSP Teknologi Digital', date: '2023-11', endDate: '2026-11', summary: 'Sertifikasi nasional dalam administrasi database dengan framework Django.', credentialId: '11843220', url: 'https://drive.google.com/file/d/1YCEHNxRW3Ozu3bG5S3soIc36eec1U09N/view', image: '/static/certifications/certificate/lsp_juniorweb.webp' },
    { slug: 'aws-cloud-practitioner-essentials', type: 'certification', name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Layanan inti AWS, skema harga, dan model shared-responsibility.', credentialId: '', url: 'https://drive.google.com/file/d/1kmqZlREcC-7_XKkVaYcYs3e3anfZKHgw/view?usp=sharing', image: '/static/certifications/certificate/aws_cloud_practitioner_essentials.webp' },
    { slug: 'aws-technical-essentials', type: 'certification', name: 'AWS Technical Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Praktik langsung dengan EC2, VPC, dan DynamoDB untuk compute, networking, dan managed data store.', credentialId: '', url: 'https://drive.google.com/file/d/1DPSi0J1MBvLrQ0gFh8OZwuhHBeR0Gs7H/view?usp=sharing', image: '/static/certifications/certificate/aws_technical_essentials.webp' },
    { slug: 'architecting-on-aws', type: 'certification', name: 'Architecting on AWS', issuer: 'AWS Training', date: '2023-06', summary: 'Pola arsitektur cloud untuk merancang dan melakukan troubleshooting solusi di ekosistem AWS.', credentialId: '', url: 'https://drive.google.com/file/d/1_AzOVgRNSHhYFN_Hrnxm8Be1X5wKlBHA/view?usp=sharing', image: '/static/certifications/certificate/aws_architecting.webp' },
    { slug: 'certificate-of-laziness', type: 'certification', name: 'Sertifikat Kemalasan', issuer: 'Ingin Menjadi Programmer Handal Namun Enggan Ngoding', date: '2025-07', summary: 'Penghargaan atas aktivitas Facebook selama periode kerja kritis, alih-alih menyelesaikan tugas yang diberikan.', image: '/static/certifications/certificate/imphnen_lazy.webp' },
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Penutur asli' },
    {
      name: 'Bahasa Inggris',
      level: 'Profesional, formal',
      note: 'Membaca, menulis, dan berkomunikasi dengan nyaman dalam konteks formal dan teknis; kefasihan percakapan sedang berkembang.',
    },
  ],
};
