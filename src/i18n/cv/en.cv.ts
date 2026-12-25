// English canonical CV content. The Indonesian version mirrors its structure.
// Types live in ../../data/cv.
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
      'Fullstack developer with four years of experience building web and mobile products. Works across database design, APIs, user interfaces, and deployment with Laravel, Go, Node.js, Vue, Next.js, Astro, and Flutter. Experience includes business systems, public-service applications, and interactive learning products.',
    seoDescription:
      "Dendi' Setiawan is a fullstack developer in Indonesia with experience building web and mobile products.",
    location: { city: 'Kudus', countryCode: 'ID', region: 'Central Java' },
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
    location: 'Central Java, Indonesia',
    startDate: '2026-03',
    endDate: 'Present',
    summary: 'Lead core system architecture, SaaS platform development, and DevOps infrastructure for an automated website builder for Indonesian SMEs.',
    highlights: [
    'Designed the core architecture with Next.js, TypeScript, Prisma, PostgreSQL, Redis, and BullMQ for structured, asynchronous website generation.',
    'Built a DeepSeek API workflow that turns structured business profiles into publishable static websites.',
    'Manage Docker- and Caddy-based deployment infrastructure, including domain configuration, reverse proxy, and Cloudflare integration.',
    'Set up Redis and BullMQ jobs to run website-generation workflows.'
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
      logo: '',
      position: 'Freelance Software Engineer',
      location: 'Remote',
      startDate: '2025-07',
      endDate: 'Present',
      summary: 'Develop and release web and mobile applications for clients, from backend services and user interfaces through deployment.',
      highlights: [
        'Design database schemas, build REST APIs, and create responsive interfaces for client applications.',
        'Deploy fullstack applications with Node.js, Go, and web technologies suited to each project.'
      ],
      keywords: ['Laravel', 'Go', 'Node.js', 'React', 'Vue', 'Flutter', 'Docker', 'Next.js']
    },
    {
      slug: 'innovasia',
      name: 'PT. Innovasia Inovasi Indonesia',
      logo: '',
      position: 'Fullstack Developer, Freelance Remote',
      location: 'West Java, Indonesia',
      startDate: '2024-07',
      endDate: '2025-07',
      summary:
        'Built business software for product marketing and charitable-fund distribution through WhatsApp Business.',
      highlights: [
        'Delivered template customizations and integrations with Meta WhatsApp API, Biteship, and JNE for ordering and shipping.',
        'Built a broadcast workflow that connects customers with sellers through WhatsApp.',
        'Handled data models, REST APIs, third-party integrations, and interfaces for operators.',
      ],
      keywords: ['Laravel', 'PHP', 'Vue', 'Meta WhatsApp API', 'Biteship', 'JNE Shipping API'],
    },
    {
      slug: 'pura-group',
      name: 'PT. Pura Group Indonesia',
      logo: '',
      position: 'Fullstack Developer & Database Administrator, Internship',
      location: 'Central Java, Indonesia',
      startDate: '2024-02',
      endDate: '2024-05',
      summary: 'Developed business applications that work alongside existing systems.',
      highlights: [
        'Built an employee data-management application with PowerBuilder and Oracle, including direct database administration.',
        'Developed an internal quality-audit system with Laravel and React for conducting and summarizing audits by user.',
      ],
      keywords: ['Laravel', 'React', 'Oracle', 'PowerBuilder', 'MySQL'],
    },
    {
      slug: 'humanika-mitra-solusi',
      name: 'PT. Humanika Mitra Solusi',
      logo: '',
      position: 'Fullstack Developer, Internship',
      location: 'Central Java, Indonesia',
      startDate: '2023-06',
      endDate: '2023-08',
      summary: 'Developed web applications for business use.',
      highlights: [
        'Built the Pilih Dhewe voting application with a REST API integration.',
        'Worked on the database schema, backend API, and administrative panel.',
      ],
      keywords: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    },
  ],
  volunteer: [
    {
      organization: 'Muria Computer Club',
      position: 'Educator / Competition Judge',
      location: 'Kudus, Indonesia',
      startDate: '2025-05',
      endDate: 'Present',
      summary: 'Teach and mentor members in practical web development.',
      highlights: [
        'Run Laravel training sessions.',
        'Guide members through hands-on development workflows and software architecture.',
        'Serve as a judge for the "Vibe Coding" competition, where first-year university students develop projects with Google AI Studio.'
      ]
    },
    {
    organization: 'Pemburu Lomba Skadaku',
    position: 'Competition Participant',
    location: 'Kudus, Indonesia',
    startDate: '2023-02',
    endDate: '2024-07',
    summary: 'Took part in technology competitions to develop technical and industry experience.',
    highlights: [
    'Joined technology competitions relevant to industry practices.',
    'Shared competition experience and knowledge with peers.'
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
      cardDescription: 'Interactive matrix lessons for web and mobile.',
      description:
        'A three-person learning project that turns matrix lessons into short interactive exercises for web and mobile.',
      seoDescription:
        'Get The Matrix is a math-learning game for web and mobile, built in Construct 3 by a three-person team.',
      date: '2022-11',
      role: 'Game Programmer',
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
      cardDescription: 'Explore and hear Javanese gamelan.',
      detailSummary: 'An interactive introduction to the instruments and sounds of Javanese gamelan.',
      screenshotCaption: 'The instrument library lets learners listen to and explore each instrument.',
      description:
        'Learners can listen to the bonang, demung, and gambang and read about the history of Javanese gamelan. A matching exercise helps them recognize the instruments by sight.',
      seoDescription:
        'Gamelaneka is an interactive learning app introducing Javanese gamelan with instrument audio and historical material.',
      date: '2023-11',
      role: 'Design & Interactive Build',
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
      cardDescription: 'A web app for running and reviewing per-user audits.',
      description:
        'An internal quality-audit system for conducting per-user audits and reviewing results, built with Laravel, React, Oracle, and REST APIs.',
      seoDescription:
        'Audit Mutu Internal System is a Laravel and React application for conducting user-level internal quality audits.',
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
      cardDescription: 'A stunting assessment and family learning app.',
      description:
        'A public-health app for recording and assessing stunting-related data, with digital learning modules for families.',
      seoDescription:
        'Family Care Stunting is a Flutter and Laravel public-health app for recording assessments and sharing learning modules.',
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
      cardDescription: 'School monitoring for madrasah supervisors.',
      description:
        'A monitoring system for Kemenag Kudus that lets madrasah supervisors record reviews and follow up on school data.',
      seoDescription:
        'Tree Smart Coach is a Laravel and Flutter monitoring system for madrasah supervision at Kemenag Kudus.',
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
        'A Google Play learning app for vocational entrepreneurship classes, covering planning, validation, production, and marketing.',
      seoDescription:
        'SNUMAKU PKWU is a Google Play learning app for vocational entrepreneurship lessons, built with Godot.',
      date: '2025-12',
      role: 'Lead Interactive Developer',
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
      cardDescription: 'Course scheduler for students.',
      detailSummary: 'A course scheduler for planning a semester before registration opens.',
      screenshotCaption: 'The course list and the weekly timetable in the same workspace.',
      description:
        'Students browse course sections and lay them out on a weekly timetable before submitting registration requests. KeRaS is an open-source progressive web app that reads course data from the campus portal and runs without an application database.',
      seoDescription:
        'KeRaS is an open-source PWA for course registration, with portal scraping and no application database.',
      date: '2026-01',
      role: 'Creator & Lead Engineer',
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
      cardDescription: 'Website builder for small businesses.',
      detailSummary: 'A website builder for small businesses in Indonesia.',
      screenshotCaption: 'The editor shows the generated site alongside its layout controls.',
      description:
        'The site builder starts with a structured business profile and uses an LLM to generate a static website in stages. I designed the core system and worked on the generation pipeline, job orchestration, and deployment infrastructure.',
      seoDescription:
        'Bi Booster is a SaaS website builder for Indonesian small businesses, using structured business profiles and an LLM workflow.',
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
        "/projects/bi-booster/5.webp",
        "/projects/bi-booster/6.webp",
      ],
      links: { live: 'https://bibooster.id' },
    },
    {
       "slug": "anatoquest",
       "isPin": false,
       "name": "AnatoQuest - Human Body Explorer",
       "cardDescription": "An anatomy and physiology game for vocational healthcare students.",
       "description": "A web-based educational game designed to help Grade 10 vocational healthcare students learn anatomy, physiology, and the relationship between body structures and their functions. Students can enjoy an experience that combines organ exploration, physiological visualization, case studies, interactive activities, quizzes, and immediate feedback.",
       "seoDescription": "AnatoQuest is a web-based anatomy and physiology learning game featuring interactive activities, case studies, and organ visualizations for vocational healthcare students.",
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
       "keywords": ["React", "Vite", "Phaser 3", "Educational Game", "Anatomy and Physiology", "Interactive Multimedia"],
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
       "detailSummary": "A virtual lab for learning how a circuit becomes a physical board.",
       "screenshotCaption": "Adjusting board dimensions and clearance in the enclosure simulator.",
       "description": "An interactive virtual-lab concept for learning electronics technical drawing and CAD design. The learning experience is organized into three connected stages: building a circuit schematic, designing PCB traces, and checking a 3D enclosure against the design.",
       "seoDescription": "E-DrawLab is a virtual-lab project for electronics CAD education, connecting schematic design, PCB routing, and enclosure modeling through interactive simulations and immediate feedback.",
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
       "keywords": ["React", "TypeScript", "Vite", "Electronics CAD", "PCB", "PWA", "Offline-First", "Interactive Learning"],
       "links": {
         "repo": "https://github.com/dendik-creation/e-drawlab",
         "live": "https://edrawlab.dendikcreation.dev"
       }
     },
     {
       "slug": "sterilab",
       "isPin": false,
       "name": "SteriLab",
       "cardDescription": "A virtual lab for practising food microbiology.",
       "description": "A web-based virtual laboratory for Grade 10 vocational students in agribusiness and agricultural product processing. Learners take on the role of food microbiology analysts, practise laboratory procedures through interactive stages, review simulated evidence, and make an evidence-based decision.",
       "seoDescription": "SteriLab is an interactive virtual lab for learning food microbiology, aseptic technique, laboratory safety, and laboratory waste management.",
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
       "keywords": ["React", "TypeScript", "Vite", "Phaser 3", "Food Microbiology", "Aseptic Technique", "Virtual Lab"],
       "links": {
         "repo": "https://github.com/dendik-creation/sterilab",
         "live": "https://sterilab.dendikcreation.dev"
       }
     }
  ],
  certificates: [
    { slug: 'aws-club-competition', type: 'award', name: '1st Place, AWS Club Competition', issuer: 'Central Java', date: '2023-11', detailSummary: 'First place for a school website project in Central Java.', summary: 'Built a school-profile website for activities and administration with WordPress, then converted it to a static site using a WordPress plugin.', image: '/static/certifications/awards/1st_aws_project.webp' },
    { slug: 'lks-web-technologies', type: 'award', name: '3rd Place, LKS Web Technologies', issuer: 'Batang City', date: '2023-05', detailSummary: 'Third place in the Central Java provincial student competition.', summary: 'Provincial web technologies competition involving native HTML5, CSS, JavaScript, and PHP tasks, a Plants vs. Zombies clone, and a Laravel and Vue job-seeker REST API.', image: '/static/certifications/awards/3rd_province_web_tech.webp' },
    { slug: 'aws-cloud-gen-ai', type: 'certification', name: 'Belajar Dasar Cloud dan Gen AI di AWS', issuer: 'Dicoding', date: '2026-04-16', endDate: '2029-04-16', detailSummary: 'Dicoding course completion in AWS cloud and generative AI fundamentals.', summary: 'AWS Cloud fundamentals and generative-AI prompt engineering.', credentialId: '53XE1QNMVZRN', url: 'https://www.dicoding.com/certificates/53XE1QNMVZRN', image: '/static/certifications/certificate/dicoding_cloud_gen_ai.webp' },
    { slug: 'spec-driven-development-kiro', type: 'certification', name: 'Spec-Driven Development dengan Kiro', issuer: 'Dicoding', date: '2026-04-13', endDate: '2029-04-13', detailSummary: 'Dicoding course completion in specification-driven backend development.', summary: 'Spec-driven backend API design and documentation with modern development tools.', credentialId: 'GRX5WOM4KZ0M', url: 'https://www.dicoding.com/certificates/GRX5WOM4KZ0M', image: '/static/certifications/certificate/dicoding_kiro_sdd.webp' },
    { slug: 'microsoft-office-specialist-excel', type: 'certification', name: 'Microsoft Office Specialist - Excel 2019', issuer: 'Microsoft', date: '2026', summary: 'Advanced spreadsheet modeling and data analysis.', credentialId: 'wNMEx-2FNW', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx', image: '/static/certifications/certificate/microsoft_office_specialsit.webp' },
    { slug: 'junior-web-programmer', type: 'certification', name: 'Junior Web Programmer (BNSP)', issuer: 'LSP Teknologi Digital', date: '2023-11', endDate: '2026-11', summary: 'National certification in database administration with the Django framework.', credentialId: '11843220', url: 'https://drive.google.com/file/d/1YCEHNxRW3Ozu3bG5S3soIc36eec1U09N/view', image: '/static/certifications/certificate/lsp_juniorweb.webp' },
    { slug: 'aws-cloud-practitioner-essentials', type: 'certification', name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Core AWS services, pricing, and the shared-responsibility model.', credentialId: '', url: 'https://drive.google.com/file/d/1kmqZlREcC-7_XKkVaYcYs3e3anfZKHgw/view?usp=sharing', image: '/static/certifications/certificate/aws_cloud_practitioner_essentials.webp' },
    { slug: 'aws-technical-essentials', type: 'certification', name: 'AWS Technical Essentials', issuer: 'AWS Training', date: '2023-06', summary: 'Hands-on work with EC2, VPC, and DynamoDB for compute, networking, and managed data storage.', credentialId: '', url: 'https://drive.google.com/file/d/1DPSi0J1MBvLrQ0gFh8OZwuhHBeR0Gs7H/view?usp=sharing', image: '/static/certifications/certificate/aws_technical_essentials.webp' },
    { slug: 'architecting-on-aws', type: 'certification', name: 'Architecting on AWS', issuer: 'AWS Training', date: '2023-06', summary: 'AWS architecture patterns for designing and troubleshooting cloud solutions.', credentialId: '', url: 'https://drive.google.com/file/d/1_AzOVgRNSHhYFN_Hrnxm8Be1X5wKlBHA/view?usp=sharing', image: '/static/certifications/certificate/aws_architecting.webp' },
    { slug: 'certificate-of-laziness', type: 'certification', name: 'Certificate of Laziness', issuer: 'Ingin Menjadi Programmer Handal Namun Enggan Ngoding', date: '2025-07', summary: 'Recognition for maintaining Facebook activity during critical work periods instead of completing assigned work.', image: '/static/certifications/certificate/imphnen_lazy.webp' },
  ],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    {
      name: 'English',
      level: 'Professional, formal',
      note: 'Reads, writes, and communicates comfortably in formal and technical contexts; conversational fluency developing.',
    },
  ],
};
