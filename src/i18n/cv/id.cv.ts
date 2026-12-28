// Indonesian CV content, aligned with the English source.
// project slugs/order (enforced at build time by ../index.ts's drift check).
// Proper nouns (product names, company names, tech/keyword names, official
// certificate titles, URLs) are intentionally left untranslated.
import type { CV } from '../../data/cv';

const region = 'Jawa Tengah';

export const cv: CV = {
  basics: {
    name: "Dendi' Setiawan",
    siteName: "Dendi' Creation",
    label: 'Fullstack Developer',
    email: 'business@dendikcreation.dev',
    cvUrl: 'https://drive.google.com/file/d/1IC-G5b8WJTjGduhHqbUdW04bh5lSSKqL/view?usp=sharing',
    summary:
      'Selama empat tahun, saya membangun aplikasi web dan mobile untuk bisnis, layanan publik, dan pembelajaran interaktif. Saya biasa mengerjakan database, API, tampilan, sampai proses rilis. Teknologi yang saya pakai antara lain Laravel, Go, Node.js, Vue, Next.js, Astro, dan Flutter.',
    seoDescription:
      `Dendi' Setiawan adalah full-stack developer di ${region} yang membangun aplikasi web dan mobile.`,
    location: { countryCode: 'ID', region },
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
    logo: '/static/experiences/bibooster.webp',
    position: 'Chief Technology Officer',
    location: 'Jawa Tengah, Indonesia',
    startDate: '2026-03',
    endDate: 'Present',
    summary: 'Di BI Booster, saya memimpin pengembangan platform SaaS yang membuat website secara otomatis untuk UMKM Indonesia. Saya juga menangani arsitektur inti dan DevOps.',
    highlights: [
    'Merancang sistem inti agar pembuatan website bisa berjalan lewat job yang terstruktur di latar belakang. Sistem ini memakai Next.js, TypeScript, Prisma, PostgreSQL, Redis, dan BullMQ.',
    'Memakai DeepSeek API untuk mengubah profil bisnis terstruktur menjadi website statis yang siap tayang.',
    'Mengelola deployment dengan Docker dan Caddy, termasuk pengaturan domain, reverse proxy, dan Cloudflare.',
    'Menyiapkan Redis dan BullMQ untuk menjalankan job pembuatan website.'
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
      logo: '/favicon.webp',
      position: 'Software Engineer Freelance',
      location: 'Remote',
      startDate: '2025-07',
      endDate: 'Present',
      summary: 'Saya membuat aplikasi web dan mobile untuk klien. Pekerjaan saya mencakup backend, tampilan, dan proses rilis.',
      highlights: [
        'Merancang skema database dan membangun REST API. Di sisi frontend, saya membuat tampilan yang menyesuaikan ukuran layar.',
        'Merilis aplikasi fullstack dengan Node.js, Go, atau teknologi web lain yang sesuai dengan proyek.'
      ],
      keywords: ['Laravel', 'Go', 'Node.js', 'React', 'Vue', 'Flutter', 'Docker', 'Next.js']
    },
    {
      slug: 'innovasia',
      name: 'PT. Innovasia Inovasi Indonesia',
      logo: '/static/experiences/innovasia.webp',
      position: 'Fullstack Developer, Freelance Remote',
      location: 'Jawa Barat, Indonesia',
      startDate: '2024-07',
      endDate: '2025-07',
      summary:
        'Saya membuat software untuk memasarkan produk dan menyalurkan dana amal lewat WhatsApp Business.',
      highlights: [
        'Menyesuaikan template dan menghubungkan Meta WhatsApp API, Biteship, serta JNE untuk menangani pesanan dan pengiriman.',
        'Membuat fitur broadcast yang menghubungkan pelanggan dengan penjual lewat WhatsApp.',
        'Mengerjakan model data, REST API, integrasi layanan lain, dan tampilan yang dipakai operator.',
      ],
      keywords: ['Laravel', 'PHP', 'Vue', 'Meta WhatsApp API', 'Biteship', 'JNE Shipping API'],
    },
    {
      slug: 'pura-group',
      name: 'PT. Pura Group Indonesia',
      logo: '/static/experiences/pura-group.webp',
      position: 'Fullstack Developer & Database Administrator, Magang',
      location: 'Jawa Tengah, Indonesia',
      startDate: '2024-02',
      endDate: '2024-05',
      summary: 'Saya membuat aplikasi bisnis yang bisa dipakai bersama sistem perusahaan yang sudah ada.',
      highlights: [
        'Membuat aplikasi data karyawan dengan PowerBuilder dan mengelola database Oracle-nya secara langsung.',
        'Membuat sistem audit mutu internal dengan Laravel dan React untuk menjalankan audit dan merangkum hasilnya per pengguna.',
      ],
      keywords: ['Laravel', 'React', 'Oracle', 'PowerBuilder', 'MySQL'],
    },
    {
      slug: 'humanika-mitra-solusi',
      name: 'PT. Humanika Mitra Solusi',
      logo: '/static/experiences/humanika-mitra-solusi.webp',
      position: 'Fullstack Developer, Magang',
      location: 'Jawa Tengah, Indonesia',
      startDate: '2023-06',
      endDate: '2023-08',
      summary: 'Saya mengerjakan aplikasi web untuk kebutuhan bisnis, termasuk Pilih Dhewe, aplikasi pemungutan suara.',
      highlights: [
        'Membuat Pilih Dhewe dan menghubungkannya ke REST API.',
        'Mengerjakan skema database serta API backend dan panel adminnya.',
      ],
      keywords: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    },
  ],
  volunteer: [
    {
      slug: 'muria-computer-club',
      organization: 'Muria Computer Club',
      logo: '/static/volunteers/mcc.webp',
      position: 'Edukator / Juri Lomba',
      location: 'Kudus, Indonesia',
      startDate: '2025-05',
      endDate: 'Present',
      summary: 'Saya mengajar pengembangan web dan mendampingi anggota klub saat mereka praktik.',
      highlights: [
        'Mengadakan pelatihan Laravel.',
        'Mendampingi anggota saat mencoba alur kerja pengembangan dan menyusun struktur aplikasinya.',
        'Menjadi juri lomba "Vibe Coding" untuk mahasiswa tahun pertama yang membuat proyek dengan Google AI Studio.'
      ]
    },
    {
      slug: 'pemburu-lomba-skadaku',
      organization: 'Pemburu Lomba Skadaku',
      logo: '/static/volunteers/pbl.webp',
      position: 'Pemburu',
      location: 'Kudus, Indonesia',
      startDate: '2023-02',
      endDate: '2024-07',
      summary: 'Saya ikut lomba teknologi untuk mengasah kemampuan teknis dan mengenal cara kerja di industri.',
      highlights: [
        'Ikut lomba dengan tantangan yang dekat dengan praktik industri.',
        'Berbagi pengalaman dan hal yang saya pelajari dari lomba dengan rekan.'
      ]
    }
  ],
  skills: [
    { name: 'Frontend', keywords: ['TypeScript', 'React', 'Next.js', 'Vue', 'Astro', 'Flutter'] },
    { name: 'Backend', keywords: ['Go', 'Node.js', 'Laravel', 'Django'] },
    { name: 'Data', keywords: ['PostgreSQL', 'MySQL', 'Oracle', 'Redis'] },
    { name: 'Deployment', keywords: ['Docker', 'AWS', 'Cloudflare', 'Caddy', 'Nginx'] },
    { name: 'Alat', keywords: ['Git', 'Notion', 'Figma', 'Wordpress', 'Godot', 'Construct3'] },
  ],
  projects: [
    {
      slug: 'get-the-matrix',
      isPin: false,
      name: 'Get The Matrix',
      cardDescription: 'Latihan matriks singkat untuk web dan mobile.',
      description:
        'Kami bertiga mengubah materi matriks jadi latihan interaktif singkat yang bisa dicoba lewat web atau ponsel.',
      seoDescription:
        'Get The Matrix berisi latihan matriks untuk web dan mobile. Game ini kami buat bertiga dengan Construct 3.',
      date: '2022-11',
      role: 'Programmer Game',
      images: [
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-1.png",
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-2.png",
        "https://github.com/dendik-creation/get-the-matrix/raw/main/images/Gameplay-3.png"
      ],
      keywords: ['Construct 3', 'Figma', 'Adobe Illustrator'],
      links: { repo: 'https://github.com/dendik-creation/get-the-matrix', live: 'https://get-the-matrix.dendikcreation.dev/' },
    },
    {
      slug: 'gamelaneka',
      isPin: false,
      name: 'Gamelaneka',
      cardDescription: 'Kenali dan dengarkan gamelan Jawa.',
      detailSummary: 'Kenali gamelan Jawa lewat bunyi alat musiknya.',
      screenshotCaption: 'Menu utama Gamelaneka untuk membuka materi alat musik dan kuis.',
      description:
        'Siswa bisa mendengarkan bunyi bonang, demung, dan gambang sambil mengenal sejarah gamelan Jawa. Mereka juga bisa mencoba latihan mencocokkan gambar untuk mengenali alat musiknya.',
      seoDescription:
        'Gamelaneka mengenalkan gamelan Jawa lewat bunyi alat musik, bacaan tentang sejarah gamelan, dan latihan mencocokkan gambar.',
      date: '2023-11',
      role: 'Desain & Build Interaktif',
      keywords: ['Construct 3', 'Figma', 'Adobe Illustrator'],
      links: { live: 'https://gamelaneka.dendikcreation.dev', repo: "https://github.com/dendik-creation/gamelaneka" },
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
      cardDescription: 'Jalankan audit internal dan lihat hasilnya per pengguna.',
      description:
        'Saya membangun sistem ini dengan Laravel, React, Oracle, dan REST API. Pengguna bisa menjalankan audit mutu internal dan meninjau hasilnya per pengguna.',
      seoDescription:
        'Audit Mutu Internal System membantu menjalankan audit mutu internal dan meninjau hasil per pengguna. Aplikasi ini dibuat dengan Laravel dan React.',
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
      cardDescription: 'Asesmen stunting dan materi belajar untuk keluarga.',
      description:
        'Aplikasi ini membantu pengguna mencatat dan menilai data stunting. Keluarga juga bisa membuka modul belajar digital di aplikasi yang sama.',
      seoDescription:
        'Family Care Stunting adalah aplikasi kesehatan masyarakat untuk mencatat asesmen stunting dan membagikan modul belajar ke keluarga. Aplikasi ini memakai Flutter dan Laravel.',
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
      cardDescription: 'Catatan dan tindak lanjut untuk pengawas madrasah.',
      description:
        'Saya membuat Tree Smart Coach untuk Kemenag Kudus. Pengawas madrasah bisa mencatat hasil tinjauan dan menindaklanjuti data sekolah lewat aplikasi ini.',
      seoDescription:
        'Tree Smart Coach membantu pengawas madrasah Kemenag Kudus mencatat tinjauan dan tindak lanjut. Aplikasi ini memakai Laravel dan Flutter.',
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
        'Siswa SMK bisa belajar kewirausahaan dari perencanaan dan validasi sampai produksi dan pemasaran. Aplikasinya tersedia di Google Play untuk dipakai di kelas.',
      seoDescription:
        'SNUMAKU PKWU membantu siswa SMK belajar kewirausahaan. Aplikasi ini dibuat dengan Godot dan tersedia di Google Play.',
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
      cardDescription: 'Susun jadwal KRS UMK di Windows atau Android.',
      detailSummary: 'Bandingkan jam kuliah dan simpan jadwal yang tidak bentrok sebelum pengisian KRS dibuka.',
      screenshotCaption: 'Tampilan web KeRaS di desktop dan ponsel.',
      description:
        'Saya membuat KeRaS untuk mahasiswa Universitas Muria Kudus. Aplikasinya bisa kamu pasang di Windows (.exe) atau Android (.apk). KeRaS mengambil jadwal kelas langsung dari portal kampus dan menyimpan rencanamu di perangkat. Saat pengisian KRS dibuka, kirim pilihan kelas lewat KeRaS, lalu cek hasilnya di portal resmi UMK.',
      seoDescription:
        'KeRaS membantu mahasiswa UMK membandingkan kelas dan mengecek bentrok jadwal KRS. Unduh versi Windows (.exe) atau Android (.apk).',
      date: '2026-01',
      role: 'Kreator & Lead Engineer',
      keywords: ['Tauri', 'Rust', 'React', 'TypeScript', 'Vite', 'Node.js', 'PostgreSQL', 'Drizzle'],
      images: [
        "/projects/keras/1.webp",
        "/projects/keras/2.webp",
        "/projects/keras/3.webp",
      ],
      links: { live: 'https://keras.dendikcreation.dev' },
    },
    {
      slug: 'bi-booster',
      isPin: true,
      name: 'Bi Booster',
      cardDescription: 'Pembuat website untuk UMKM.',
      detailSummary: 'Bi Booster membantu UMKM Indonesia membuat website dari profil usaha.',
      screenshotCaption: 'Halaman utama BI Booster memperkenalkan pembuat website tanpa koding.',
      description:
        'Bi Booster memakai LLM untuk mengubah profil usaha terstruktur menjadi website statis secara bertahap. Saya merancang sistem inti, lalu mengerjakan alur pembuatan website, pengaturan job di latar belakang, dan infrastruktur deployment.',
      seoDescription:
        'Bi Booster adalah platform SaaS untuk UMKM Indonesia yang memakai LLM untuk membuat website statis dari profil usaha terstruktur.',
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
      ],
      links: { live: 'https://bibooster.id' },
    },
    {
      "slug": "anatoquest",
      "isPin": false,
      "name": "AnatoQuest - Penjelajah Tubuh Manusia",
      "cardDescription": "Game web tentang anatomi dan cara kerja tubuh.",
      "description": "Di game web ini, siswa kelas X SMK Layanan Kesehatan bisa menjelajahi organ dan melihat cara kerjanya. Studi kasus dan aktivitas interaktif membantu siswa memahami hubungan antara bentuk organ dan fungsinya. Kuis langsung memberi umpan balik.",
      "seoDescription": "AnatoQuest membantu siswa SMK Layanan Kesehatan belajar anatomi dan fisiologi lewat visualisasi organ, studi kasus, dan aktivitas interaktif.",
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
       "keywords": ["React", "TypeScript", "Vite", "Figma"],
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
      "detailSummary": "Ikuti proses dari gambar rangkaian sampai mengecek apakah papan muat di casing.",
       "screenshotCaption": "Menu E-DrawLab menampilkan empat tahap desain dan evaluasi.",
      "description": "E-DrawLab adalah konsep lab virtual interaktif untuk belajar gambar teknik elektronika dan CAD. Mulai dari menggambar skema rangkaian, lanjut merancang jalur PCB, lalu cek apakah papan muat di model casing 3D.",
      "seoDescription": "E-DrawLab adalah lab virtual CAD elektronika untuk menggambar skema, merancang jalur PCB, dan mengecek casing 3D dengan umpan balik langsung.",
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
       "keywords": ["React", "TypeScript", "Vite", "Figma"],
      "links": {
        "repo": "https://github.com/dendik-creation/e-drawlab",
        "live": "https://edrawlab.dendikcreation.dev"
      }
    },
    {
      "slug": "sterilab",
      "isPin": false,
      "name": "SteriLab",
      "cardDescription": "Latihan mikrobiologi pangan di lab virtual.",
      "description": "Di lab online ini, siswa kelas X SMK bidang Agribisnis Pengolahan Hasil Pertanian berperan sebagai analis mikrobiologi pangan. Mereka mencoba prosedur lab lewat simulasi, memeriksa bukti, lalu mengambil keputusan dari hasil yang mereka temukan.",
      "seoDescription": "SteriLab adalah lab virtual untuk belajar mikrobiologi pangan. Siswa bisa berlatih teknik aseptik dan belajar tentang keselamatan kerja serta penanganan limbah lab.",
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
       "keywords": ["React", "TypeScript", "Vite", "Figma"],
      "links": {
        "repo": "https://github.com/dendik-creation/sterilab",
        "live": "https://sterilab.dendikcreation.dev"
      }
    }
  ],
  certificates: [
    { slug: 'aws-club-competition', type: 'award', isPin: true, name: 'Juara 1, Kompetisi AWS Club', issuer: 'Jawa Tengah', date: '2023-11', detailSummary: 'Juara pertama untuk proyek website sekolah di Jawa Tengah.', summary: 'Saya membuat website profil sekolah dengan WordPress untuk kegiatan dan administrasi. Setelah itu, saya memakai plugin untuk menjadikannya website statis.', image: '/static/certifications/awards/1st_aws_project.webp' },
    { slug: 'lks-web-technologies', type: 'award', isPin: true, name: 'Juara 3, LKS Web Technologies', issuer: 'Kabupaten Batang', date: '2023-05', detailSummary: 'Juara ketiga di Lomba Kompetensi Siswa tingkat Jawa Tengah.', summary: 'Tugas lombanya memakai HTML5, CSS, JavaScript, dan PHP native. Ada juga pembuatan versi ulang Plants vs. Zombies dan REST API untuk pencari kerja dengan Laravel dan Vue.', image: '/static/certifications/awards/3rd_province_web_tech.webp' },
    {
      slug: 'mobile-app-development-basics',
      type: 'certification',
      isPin: false,
      name: 'Belajar Dasar Pengembangan Aplikasi Mobile',
      issuer: 'Dicoding',
      date: '2026-12-06',
      endDate: '2029-12-06',
      detailSummary: 'Kelas 16 jam tentang dasar pengembangan aplikasi mobile, dengan praktik membuat prototipe.',
      summary: 'Saya belajar mengenali perbedaan antarplatform mobile dan memilih teknologi yang sesuai untuk sebuah aplikasi. Kelas ini membahas siklus pengembangan perangkat lunak (SDLC), termasuk arsitektur aplikasi dan siklus hidup komponennya. Ada juga pembahasan tentang peran dan keterampilan mobile developer. Penilaiannya lewat kuis di akhir setiap modul dan ujian akhir kelas.',
      credentialId: 'N9ZO02298XG5',
      url: 'https://www.dicoding.com/certificates/N9ZO02298XG5',
      image: '/static/certifications/certificate/dicoding_basic_mobile_app.webp',
    },
    {
      slug: 'kotlin-starter',
      type: 'certification',
      isPin: true,
      name: 'Memulai Pemrograman dengan Kotlin',
      issuer: 'Dicoding',
      date: '2026-12-02',
      endDate: '2029-12-02',
      detailSummary: 'Kelas Kotlin 50 jam dengan ujian akhir dan proyek latihan yang mencakup dasar bahasa sampai concurrency.',
      summary: 'Saya mulai dengan menulis dan menjalankan program Kotlin memakai Gradle dan Kotlin DSL. Setelah belajar tipe data, fungsi, null safety, dan alur kontrol, saya berlatih memakai OOP dan functional programming. Saya memakai collections untuk mengelola data dan generics agar satu class bisa menerima berbagai tipe data. Kelas ini juga membahas cara menjalankan tugas secara bersamaan dengan coroutine. Kurikulumnya mengacu pada standar kompetensi Google Developers Authorized Training Partner.',
      credentialId: '6RPNOGVR4X2M',
      url: 'https://www.dicoding.com/certificates/6RPNOGVR4X2M',
      image: '/static/certifications/certificate/dicoding_kotlin_starter.webp',
    },
    { slug: 'aws-cloud-gen-ai', type: 'certification', isPin: true, name: 'Belajar Dasar Cloud dan Gen AI di AWS', issuer: 'Dicoding', date: '2026-04-16', endDate: '2029-04-16', detailSummary: 'Menyelesaikan kelas Dicoding tentang dasar AWS Cloud dan AI generatif.', summary: 'Di kelas ini, saya belajar dasar AWS Cloud dan cara menulis prompt untuk AI generatif.', credentialId: '53XE1QNMVZRN', url: 'https://www.dicoding.com/certificates/53XE1QNMVZRN', image: '/static/certifications/certificate/dicoding_cloud_gen_ai.webp' },
    { slug: 'spec-driven-development-kiro', type: 'certification', isPin: true, name: 'Spec-Driven Development dengan Kiro', issuer: 'Dicoding', date: '2026-04-13', endDate: '2029-04-13', detailSummary: 'Menyelesaikan kelas Dicoding tentang cara mengembangkan backend dari spesifikasi.', summary: 'Kelas ini membahas cara memakai spesifikasi dan alat pengembangan untuk merancang serta mendokumentasikan API backend.', credentialId: 'GRX5WOM4KZ0M', url: 'https://www.dicoding.com/certificates/GRX5WOM4KZ0M', image: '/static/certifications/certificate/dicoding_kiro_sdd.webp' },
    { slug: 'microsoft-office-specialist-excel', type: 'certification', isPin: true, name: 'Microsoft Office Specialist - Excel 2019', issuer: 'Microsoft', date: '2026', summary: 'Membuat model spreadsheet tingkat lanjut dan menganalisis data di Excel.', credentialId: 'wNMEx-2FNW', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx', image: '/static/certifications/certificate/microsoft_office_specialsit.webp' },
    { slug: 'junior-web-programmer', type: 'certification', isPin: false, name: 'Junior Web Programmer (BNSP)', issuer: 'LSP Teknologi Digital', date: '2023-11', endDate: '2026-11', summary: 'Sertifikasi nasional yang mencakup administrasi database dengan Django.', credentialId: '11843220', url: 'https://drive.google.com/file/d/1YCEHNxRW3Ozu3bG5S3soIc36eec1U09N/view', image: '/static/certifications/certificate/lsp_juniorweb.webp' },
    { slug: 'aws-cloud-practitioner-essentials', type: 'certification', isPin: false, name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Dasar layanan dan harga AWS, termasuk pembagian tanggung jawab antara AWS dan pengguna.', credentialId: '', url: 'https://drive.google.com/file/d/1kmqZlREcC-7_XKkVaYcYs3e3anfZKHgw/view?usp=sharing', image: '/static/certifications/certificate/aws_cloud_practitioner_essentials.webp' },
    { slug: 'aws-technical-essentials', type: 'certification', isPin: false, name: 'AWS Technical Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Praktik langsung memakai EC2 untuk komputasi, VPC untuk jaringan, dan DynamoDB untuk penyimpanan data terkelola.', credentialId: '', url: 'https://drive.google.com/file/d/1DPSi0J1MBvLrQ0gFh8OZwuhHBeR0Gs7H/view?usp=sharing', image: '/static/certifications/certificate/aws_technical_essentials.webp' },
    { slug: 'architecting-on-aws', type: 'certification', isPin: false, name: 'Architecting on AWS', issuer: 'AWS Training', date: '2023-06', summary: 'Belajar memakai pola arsitektur AWS untuk merancang sistem cloud dan mencari sumber masalahnya saat terjadi gangguan.', credentialId: '', url: 'https://drive.google.com/file/d/1_AzOVgRNSHhYFN_Hrnxm8Be1X5wKlBHA/view?usp=sharing', image: '/static/certifications/certificate/aws_architecting.webp' },
    { slug: 'certificate-of-laziness', type: 'certification', isPin: false, name: 'Sertifikat Kemalasan', issuer: 'Ingin Menjadi Programmer Handal Namun Enggan Ngoding', date: '2025-07', summary: 'Karena tetap aktif di Facebook saat seharusnya mengerjakan tugas penting.', image: '/static/certifications/certificate/imphnen_lazy.webp' },
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Penutur asli' },
    {
      name: 'Bahasa Inggris',
      level: 'Profesional, formal',
      note: 'Saya nyaman membaca, menulis, dan berkomunikasi dalam bahasa Inggris untuk urusan formal dan teknis. Saya masih melatih percakapan sehari-hari.',
    },
  ],
};
