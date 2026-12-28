// English canonical CV content. The Indonesian version mirrors its structure.
// Types live in ../../data/cv.
import type { CV } from '../../data/cv';

const region = 'Central Java';

export const cv: CV = {
  basics: {
    name: "Dendi' Setiawan",
    siteName: "Dendi' Creation",
    label: 'Fullstack Developer',
    email: 'business@dendikcreation.dev',
    cvUrl: 'https://drive.google.com/file/d/1IC-G5b8WJTjGduhHqbUdW04bh5lSSKqL/view?usp=sharing',
    summary:
      "I've spent four years building web and mobile apps, including business tools, public service apps, and interactive learning projects. I work across databases, APIs, interfaces, and deployment. My toolkit includes Laravel, Go, Node.js, Vue, Next.js, Astro, and Flutter.",
    seoDescription:
      `Dendi' Setiawan is a full-stack developer based in ${region} who builds web and mobile apps.`,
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
    location: 'Central Java, Indonesia',
    startDate: '2026-03',
    endDate: 'Present',
    summary: 'I lead development of a SaaS platform that automates website creation for small and midsize businesses in Indonesia. I look after the core architecture and DevOps.',
    highlights: [
    'Designed the core system so websites can be generated in structured background jobs. It uses Next.js, TypeScript, Prisma, PostgreSQL, Redis, and BullMQ.',
    'Used the DeepSeek API to turn structured business profiles into static sites ready to publish.',
    'Manage deployments with Docker and Caddy, including domain setup, reverse proxying, and Cloudflare.',
    'Set up Redis and BullMQ to run the jobs that generate websites.'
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
    }
,
    {
      slug: 'freelance',
      name: 'Freelance',
      logo: '/favicon.webp',
      position: 'Freelance Software Engineer',
      location: 'Remote',
      startDate: '2025-07',
      endDate: 'Present',
      summary: 'I build and ship web and mobile apps for clients. I work on the backend, the screens people use, and deployment.',
      highlights: [
        'Design database schemas and build REST APIs. On the frontend, I build interfaces that adapt to different screen sizes.',
        'Deploy fullstack apps with Node.js, Go, or other web tools that fit the project.'
      ],
      keywords: ['Laravel', 'Go', 'Node.js', 'React', 'Vue', 'Flutter', 'Docker', 'Next.js']
    },
    {
      slug: 'innovasia',
      name: 'PT. Innovasia Inovasi Indonesia',
      logo: '/static/experiences/innovasia.webp',
      position: 'Fullstack Developer, Freelance Remote',
      location: 'West Java, Indonesia',
      startDate: '2024-07',
      endDate: '2025-07',
      summary:
        'I built tools for marketing products and distributing charitable funds through WhatsApp Business.',
      highlights: [
        "Customized templates and connected Meta's WhatsApp API, Biteship, and JNE to handle orders and shipping.",
        'Built a WhatsApp broadcast flow that connects customers with sellers.',
        'Worked on data models, REST APIs, integrations with external services, and the screens operators use.',
      ],
      keywords: ['Laravel', 'PHP', 'Vue', 'Meta WhatsApp API', 'Biteship', 'JNE Shipping API'],
    },
    {
      slug: 'pura-group',
      name: 'PT. Pura Group Indonesia',
      logo: '/static/experiences/pura-group.webp',
      position: 'Fullstack Developer & Database Administrator, Internship',
      location: 'Central Java, Indonesia',
      startDate: '2024-02',
      endDate: '2024-05',
      summary: "I built business apps that worked alongside the company's existing systems.",
      highlights: [
        'Built a PowerBuilder app for employee records and administered its Oracle database.',
        'Built an internal quality audit system with Laravel and React to run audits and summarize results by user.',
      ],
      keywords: ['Laravel', 'React', 'Oracle', 'PowerBuilder', 'MySQL'],
    },
    {
      slug: 'humanika-mitra-solusi',
      name: 'PT. Humanika Mitra Solusi',
      logo: '/static/experiences/humanika-mitra-solusi.webp',
      position: 'Fullstack Developer, Internship',
      location: 'Central Java, Indonesia',
      startDate: '2023-06',
      endDate: '2023-08',
      summary: 'I worked on web apps for the business, including Pilih Dhewe, a voting app.',
      highlights: [
        'Built Pilih Dhewe and connected it to a REST API.',
        'Worked on the database schema, backend API, and administrative panel.',
      ],
      keywords: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    },
  ],
  volunteer: [
    {
      slug: 'muria-computer-club',
      organization: 'Muria Computer Club',
      logo: '/static/volunteers/mcc.webp',
      position: 'Educator / Competition Judge',
      location: 'Kudus, Indonesia',
      startDate: '2025-05',
      endDate: 'Present',
      summary: 'I teach web development and help club members learn by building things.',
      highlights: [
        'Run Laravel training sessions.',
        'Help members practice development workflows and work out how to structure their apps.',
        'Judge "Vibe Coding," a competition where first-year university students build projects with Google AI Studio.'
      ]
    },
    {
      slug: 'pemburu-lomba-skadaku',
      organization: 'Pemburu Lomba Skadaku',
      logo: '/static/volunteers/pbl.webp',
      position: 'Competition Participant',
      location: 'Kudus, Indonesia',
      startDate: '2023-02',
      endDate: '2024-07',
      summary: 'I entered technology competitions to sharpen my skills and learn how people work in the industry.',
      highlights: [
        'Competed in events that drew on industry practices.',
        'Shared what I learned from the competitions with peers.'
      ]
    }
  ],
  skills: [
    { name: 'Frontend', keywords: ['TypeScript', 'React', 'Next.js', 'Vue', 'Astro', 'Flutter'] },
    { name: 'Backend', keywords: ['Go', 'Node.js', 'Laravel', 'Django'] },
    { name: 'Data', keywords: ['PostgreSQL', 'MySQL', 'Oracle', 'Redis'] },
    { name: 'Delivery', keywords: ['Docker', 'AWS', 'Cloudflare', 'Caddy', 'Nginx'] },
    { name: 'Tool', keywords: ['Git', 'Notion', 'Figma', 'Wordpress', 'Godot', 'Construct 3'] },
  ],
  projects: [
    {
      slug: 'get-the-matrix',
      isPin: false,
      name: 'Get The Matrix',
      cardDescription: 'Short, interactive matrix exercises for web and mobile.',
      description:
        'Our team of three turned matrix lessons into short exercises you can work through on the web or on a mobile device.',
      seoDescription:
        'Get The Matrix is a web and mobile game for learning matrices. Our team of three built it with Construct 3.',
      date: '2022-11',
      role: 'Game Programmer',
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
      cardDescription: 'Listen to the instruments of Javanese gamelan.',
      detailSummary: 'Get to know Javanese gamelan by listening to its instruments.',
      screenshotCaption: 'Gamelaneka’s main menu opens the instrument lessons and quizzes.',
      description:
        'Listen to the bonang, demung, and gambang, then read about the history of Javanese gamelan. Try the matching exercise to see which instruments you can recognize by sight.',
      seoDescription:
        'Listen to Javanese gamelan instruments in Gamelaneka. Read about gamelan history and try a matching exercise.',
      date: '2023-11',
      role: 'Design & Interactive Build',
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
      cardDescription: 'Run internal audits and review results by user.',
      description:
        'I built this internal quality audit system with Laravel, React, Oracle, and REST APIs. It lets users run audits and review results by user.',
      seoDescription:
        'Audit Mutu Internal System is a Laravel and React app for running internal quality audits and reviewing results by user.',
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
      cardDescription: 'Stunting assessments and learning resources for families.',
      description:
        'The app helps users record data and make stunting assessments. It also gives families digital learning modules they can work through.',
      seoDescription:
        'Family Care Stunting is a public health app built with Flutter and Laravel. Record stunting assessments and share learning modules with families.',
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
      cardDescription: 'Track reviews and follow-ups at madrasahs.',
      description:
        'I built Tree Smart Coach for Kemenag Kudus. It gives madrasah supervisors a place to record reviews and follow up on school data.',
      seoDescription:
        'Tree Smart Coach helps Kemenag Kudus supervise madrasahs. Supervisors can record reviews and follow up in an app built with Laravel and Flutter.',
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
      cardDescription: 'Entrepreneurship lessons for vocational students.',
      description:
        'This app is for vocational entrepreneurship classes. Students work through planning and validation before moving on to production and marketing. It is available on Google Play.',
      seoDescription:
        'SNUMAKU PKWU teaches entrepreneurship to vocational students. Built with Godot, the app is available on Google Play.',
      date: '2025-12',
      role: 'Lead Interactive Developer',
      keywords: ['Godot', 'Figma'],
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
      cardDescription: 'Plan your UMK course schedule on Windows or Android.',
      detailSummary: 'Compare class times and save a weekly timetable without clashes before registration opens.',
      screenshotCaption: 'The KeRaS web layout on desktop and mobile.',
      description:
        'I built KeRaS for students at Universitas Muria Kudus. You can install it on Windows (.exe) or Android (.apk). The app pulls class times directly from the campus portal and saves your plan on your device. When registration opens, send your choices through KeRaS, then check your enrollment in the official UMK portal.',
      seoDescription:
        'KeRaS helps UMK students compare classes and check for timetable clashes. Download the Windows installer (.exe) or the Android app (.apk).',
      date: '2026-01',
      role: 'Creator & Lead Engineer',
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
      cardDescription: 'Website builder for small businesses.',
      detailSummary: 'Bi Booster helps small businesses in Indonesia build a website from a business profile.',
      screenshotCaption: 'The BI Booster homepage introduces its no-code website builder.',
      description:
        'The builder takes a structured business profile and uses an LLM to generate a static website in stages. I designed the core system and worked on how it generates sites, coordinates background jobs, and handles deployment.',
      seoDescription:
        'Bi Booster is a SaaS website builder for Indonesian small businesses. It uses an LLM to turn structured profiles into static sites.',
      date: '2026-03',
      role: 'Core Systems & DevOps Architect',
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
       "name": "AnatoQuest - Human Body Explorer",
       "cardDescription": "A browser game about anatomy and how the body works.",
       "description": "In this browser game, Grade 10 vocational healthcare students explore organs and see how they work. Case studies and interactive activities help students connect each body part's structure with what it does. Quizzes give feedback right away.",
       "seoDescription": "AnatoQuest helps vocational healthcare students learn anatomy and physiology through organ visuals, case studies, and interactive activities.",
       "date": '2026-09',
       "role": "Solo Game Design & Developer",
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
       "name": "E-DrawLab - Electronics CAD Design",
       "cardDescription": "Virtual lab for circuit and PCB design.",
       "detailSummary": "Follow a circuit from its schematic to a board layout in a virtual lab.",
        "screenshotCaption": "The E-DrawLab menu shows the four design and assessment stages.",
       "description": "This virtual lab concept teaches electronics drawing and CAD in three steps. Start with a circuit schematic, route the traces on a PCB, then check how the board fits in a 3D enclosure model.",
       "seoDescription": "E-DrawLab is a virtual electronics CAD lab for building schematics, routing PCB traces, and checking 3D enclosures with immediate feedback.",
       "date": '2026-07',
       "role": "Game Developer",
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
       "cardDescription": "Practice food microbiology in a virtual lab.",
       "description": "Grade 10 vocational students in agribusiness and agricultural product processing play the role of food microbiology analysts. In this online lab, they work through simulated procedures, review the evidence, and decide what to do based on what they find.",
       "seoDescription": "SteriLab is a virtual lab for food microbiology where students practice aseptic technique and learn about lab safety and waste handling.",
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
    { slug: 'aws-club-competition', type: 'award', isPin: true, name: '1st Place, AWS Club Competition', issuer: 'Central Java', date: '2023-11', detailSummary: 'First place for a school website project in Central Java.', summary: 'I built a school profile site in WordPress for activities and administration, then used a plugin to make the site static.', image: '/static/certifications/awards/1st_aws_project.webp' },
    { slug: 'lks-web-technologies', type: 'award', isPin: true, name: '3rd Place, LKS Web Technologies', issuer: 'Batang City', date: '2023-05', detailSummary: 'Third place in the Central Java provincial student competition.', summary: 'The provincial competition included tasks with plain HTML5, CSS, JavaScript, and PHP. It also covered a Plants vs. Zombies clone and a REST API for job seekers built with Laravel and Vue.', image: '/static/certifications/awards/3rd_province_web_tech.webp' },
    {
      slug: 'mobile-app-development-basics',
      type: 'certification',
      isPin: false,
      name: 'Belajar Dasar Pengembangan Aplikasi Mobile',
      issuer: 'Dicoding',
      date: '2026-12-06',
      endDate: '2029-12-06',
      detailSummary: 'A 16-hour introduction to mobile app development, with practice building an app prototype.',
      summary: 'I learned what distinguishes mobile platforms and how to choose technology for an app. The course walked through the software development life cycle (SDLC), including app architecture and component lifecycles. It also covered what mobile developers do and the skills they need. Assessment included quizzes at the end of each module and a final exam.',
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
      detailSummary: 'A 50-hour Kotlin course with a final exam and a practice project covering language fundamentals through concurrency.',
      summary: 'I started by writing and running Kotlin programs with Gradle and Kotlin DSL. After working with data types, functions, null safety, and control flow, I practiced object-oriented and functional programming. I used collections to work with data and generics to write classes that accept different types. The course also covered how to run tasks concurrently with coroutines. The curriculum follows competency standards from Google Developers Authorized Training Partner.',
      credentialId: '6RPNOGVR4X2M',
      url: 'https://www.dicoding.com/certificates/6RPNOGVR4X2M',
      image: '/static/certifications/certificate/dicoding_kotlin_starter.webp',
    },
    { slug: 'aws-cloud-gen-ai', type: 'certification', isPin: true, name: 'Belajar Dasar Cloud dan Gen AI di AWS', issuer: 'Dicoding', date: '2026-04-16', endDate: '2029-04-16', detailSummary: 'Completed a Dicoding course on AWS Cloud and generative AI basics.', summary: 'The course covered AWS Cloud fundamentals and how to write prompts for generative AI.', credentialId: '53XE1QNMVZRN', url: 'https://www.dicoding.com/certificates/53XE1QNMVZRN', image: '/static/certifications/certificate/dicoding_cloud_gen_ai.webp' },
    { slug: 'spec-driven-development-kiro', type: 'certification', isPin: true, name: 'Spec-Driven Development dengan Kiro', issuer: 'Dicoding', date: '2026-04-13', endDate: '2029-04-13', detailSummary: 'Completed a Dicoding course on building backends from a specification.', summary: 'The course covered how to start from a spec, then use development tools to design and document backend APIs.', credentialId: 'GRX5WOM4KZ0M', url: 'https://www.dicoding.com/certificates/GRX5WOM4KZ0M', image: '/static/certifications/certificate/dicoding_kiro_sdd.webp' },
    { slug: 'microsoft-office-specialist-excel', type: 'certification', isPin: true, name: 'Microsoft Office Specialist - Excel 2019', issuer: 'Microsoft', date: '2026', summary: 'Advanced spreadsheet modeling and data analysis.', credentialId: 'wNMEx-2FNW', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx', image: '/static/certifications/certificate/microsoft_office_specialsit.webp' },
    { slug: 'junior-web-programmer', type: 'certification', isPin: false, name: 'Junior Web Programmer (BNSP)', issuer: 'LSP Teknologi Digital', date: '2023-11', endDate: '2026-11', summary: 'National certification covering database administration with Django.', credentialId: '11843220', url: 'https://drive.google.com/file/d/1YCEHNxRW3Ozu3bG5S3soIc36eec1U09N/view', image: '/static/certifications/certificate/lsp_juniorweb.webp' },
    { slug: 'aws-cloud-practitioner-essentials', type: 'certification', isPin: false, name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'The basics of AWS services and pricing, including what AWS manages and what customers are responsible for.', credentialId: '', url: 'https://drive.google.com/file/d/1kmqZlREcC-7_XKkVaYcYs3e3anfZKHgw/view?usp=sharing', image: '/static/certifications/certificate/aws_cloud_practitioner_essentials.webp' },
    { slug: 'aws-technical-essentials', type: 'certification', isPin: false, name: 'AWS Technical Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Hands-on practice with EC2 for compute, VPC for networking, and DynamoDB for managed data storage.', credentialId: '', url: 'https://drive.google.com/file/d/1DPSi0J1MBvLrQ0gFh8OZwuhHBeR0Gs7H/view?usp=sharing', image: '/static/certifications/certificate/aws_technical_essentials.webp' },
    { slug: 'architecting-on-aws', type: 'certification', isPin: false, name: 'Architecting on AWS', issuer: 'AWS Training', date: '2023-06', summary: 'How to use AWS architecture patterns to design cloud systems and figure out what to check when they break.', credentialId: '', url: 'https://drive.google.com/file/d/1_AzOVgRNSHhYFN_Hrnxm8Be1X5wKlBHA/view?usp=sharing', image: '/static/certifications/certificate/aws_architecting.webp' },
    { slug: 'certificate-of-laziness', type: 'certification', isPin: false, name: 'Certificate of Laziness', issuer: 'Ingin Menjadi Programmer Handal Namun Enggan Ngoding', date: '2025-07', summary: 'For staying active on Facebook when I was supposed to be getting important work done.', image: '/static/certifications/certificate/imphnen_lazy.webp' },
  ],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    {
      name: 'English',
      level: 'Professional, formal',
      note: "I'm comfortable reading, writing, and communicating in English in formal and technical settings. I'm still building fluency in everyday conversation.",
    },
  ],
};
