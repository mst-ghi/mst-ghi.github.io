export const en = {
  name: 'Mostafa Gholami',
  headline: 'Senior Software Engineer',
  description:
    'Senior Software Engineer with +9 years of experience designing and building scalable web platforms with NestJS, Next.js, Golang, and Turborepo. Specialized in monorepo architectures, multi-tenant systems, real-time features, and clean, maintainable codebases — with mobile experience in React Native. Delivering complex products from architecture to production for startups and established companies.',
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    vibe: 'Vibe',
    soft: 'Soft Skills',
    experience: 'Experience',
    projects: 'Projects',
    opensource: 'Open Source',
    writing: 'Writing',
    contact: 'Contact',
    menu: 'Toggle menu',
  },
  hero: {
    badge: 'Available for new opportunities',
    hi: "Hi, I'm",
    pitch:
      'I build scalable web platforms from architecture to production — for startups and established companies.',
    viewWork: 'View my work',
    workWithMe: 'Work with me',
  },
  about: {
    eyebrow: 'About me',
    titleBefore: 'Turning complex problems into',
    titleAccent: 'clean products',
    p2: "Over the last couple of years I've been deepening my Golang expertise, and I now build production backend services in Go (Gin) with Swagger, Redis, Atlas migrations, Bob, and OpenTelemetry — most recently powering the backend at AllinGo alongside a Turborepo frontend.",
    p3: 'I care deeply about developer experience, scalable architecture, and delightful UI — bringing motion-rich interfaces to life while keeping the codebase maintainable across large monorepos.',
    education: 'Education',
    basedIn: 'Based in',
    languages: 'Languages',
    degree: 'Bachelor in Computer Engineering',
    school: 'Islamic Azad University',
    address: 'Isfahan, Iran',
    spoken: 'Persian (Native) · English (B1 — Intermediate)',
  },
  stats: {
    experience: 'Years of Experience',
    projects: 'Projects Delivered',
    companies: 'Companies & Teams',
    opensource: 'Open Source Hubs',
  },
  skills: {
    eyebrow: 'Tech stack',
    titleBefore: 'Skills &',
    titleAccent: 'capabilities',
    sub: 'A full-stack toolkit spanning resilient backends, polished frontends, and the architecture that ties them together.',
    groups: {
      'Backend (Node.js)': 'Backend (Node.js)',
      'Golang & Cloud': 'Golang & Cloud',
      Frontend: 'Frontend',
      'Architecture & Coding': 'Architecture & Coding',
      'Vibe Coding': 'Vibe Coding',
      'Soft Skills': 'Soft Skills',
    },
  },
  vibe: {
    eyebrow: 'Vibe coding',
    titleBefore: 'AI-assisted',
    titleAccent: 'development',
    sub: 'How I ship faster with agents, specs, and a living knowledge system — the AI-assisted stack from my CV.',
    items: {
      claude: {
        name: 'Claude',
        desc: 'Planning, long-context reviews, and multi-step agent workflows.',
      },
      cursor: {
        name: 'Cursor',
        desc: 'Daily IDE pairing for refactors, reviews, and multi-file edits.',
      },
      codex: {
        name: 'Codex',
        desc: 'Fast scaffolding and targeted generation when the spec is clear.',
      },
      opencode: {
        name: 'OpenCode',
        desc: 'Open-source AI coding agent for terminal-first, multi-model workflows.',
      },
      speckit: {
        name: 'GitHub Spec-Kit',
        desc: 'Spec-first delivery so implementation starts from a written contract.',
      },
      knowledge: {
        name: 'Knowledge Management',
        desc: 'Notes, graphs, and reusable context that keep agents grounded.',
      },
    },
  },
  soft: {
    eyebrow: 'Soft skills',
    titleBefore: 'How I',
    titleAccent: 'work with people',
    sub: 'The human side of shipping: clear communication, ownership, and raising the bar with the team.',
    items: {
      communication: {
        name: 'Technical Communication',
        desc: 'Clear write-ups for trade-offs, decisions, and system design.',
      },
      mentoring: {
        name: 'Mentoring',
        desc: 'Unblocking teammates and lifting the quality of the codebase.',
      },
      ownership: {
        name: 'Ownership',
        desc: 'End-to-end delivery from architecture through production.',
      },
      problemSolving: {
        name: 'Problem Solving',
        desc: 'Breaking messy systems into slices that can actually ship.',
      },
      collaboration: {
        name: 'Collaboration',
        desc: 'Working across product, design, and backend/frontend.',
      },
      leadership: {
        name: 'Technical Leadership',
        desc: 'Setting technical direction, aligning trade-offs, and unblocking delivery.',
      },
    },
  },
  experience: {
    eyebrow: 'Career',
    titleBefore: 'Work',
    titleAccent: 'experience',
    sub: '+9 years shipping products across startups and agencies — from microservices backends to design-system-driven frontends.',
    items: {
      AllinGo: {
        title: 'Senior Software Engineer',
        period: 'Aug 2025 — Aug 2026',
        type: 'Full-time',
        points: [
          'Designed and built production backend services with Golang (Gin) and Node.js, including Swagger/OpenAPI contracts, Redis caching, queues, and OpenTelemetry observability',
          'Owned PostgreSQL and MongoDB data layers, including schema design and migrations with Atlas and type-safe SQL access via Bob',
          'Led Turborepo monorepo management across multiple web apps and shared UI libraries, and maintained CI/CD workflows',
          'Delivered customer-facing apps and dashboards with React, Next.js, and Vite, applying Atomic Design and feature-based architecture',
          'Built partner integrations and secure cross-app authentication via shared cookies, with global state via Zustand',
          'Promoted code quality and code security, used Claude and Codex for AI-assisted development, and maintained a shared knowledge base',
          'Owned features end-to-end with clear technical communication and problem solving across product, design, and engineering',
        ],
      },
      'Couple Nest': {
        title: 'Senior Software Engineer',
        period: 'May 2026 — Oct 2026',
        type: 'Project-based',
        points: [
          'Built the Go (Gin, GORM) API and PostgreSQL schema from scratch with 60 reversible migrations, dual auth (mobile opaque tokens + backoffice JWT), role guards, and Swagger/OpenAPI docs',
          'Implemented the activity engine (branching step resolver, Check-in / Guess / Collab / Chat play loops), scheduled Postbox notes, albums, memories journal, pairing with anti-abuse, and a push notification scheduler',
          'Built the Next.js 16 + Mantine backoffice with Activity Studio, schema validation, versioned authoring with rollback, and role-gated admin tools',
          'Developed the React Native / Expo mobile app with native Android & iOS projects, TanStack Query, Zustand, and Figma-driven UI',
          'Owned Docker-based CI/CD (GitHub Actions → Docker Hub → SSH Compose deploy), PostgreSQL + MinIO/S3 object storage, config/secrets handling, and server operations',
          'Wrote cross-repo product specs, architecture docs, and ~95 API flow references in a Mintlify docs site as the single source of truth',
        ],
      },
      Freelance: {
        title: 'Senior Software Engineer',
        period: 'Oct 2024 — Jun 2025',
        type: 'Flexible-time',
        points: [
          'Delivered cross-platform, performant web apps, PWAs, and React Native mobile apps for multiple clients',
          'Architected full-stack solutions with Golang, Node.js, NestJS, PostgreSQL, MongoDB, Redis, Prisma, and TypeORM',
          'Built frontends with React, Next.js, Turborepo, and Mantine, plus Telegram Mini Apps (TMA) with third-party partner integrations',
          'Used caching and queues to improve performance and reliability, and maintained CI/CD workflows with a focus on code quality and code security',
          'Owned projects end-to-end, from architecture and implementation through delivery, with direct technical communication to clients',
          'Used AI-assisted development (Claude, Codex) and knowledge-base documentation',
        ],
      },
      'Avid Advice': {
        period: 'Oct 2021 — Oct 2024',
        type: 'Full-time',
        points: [
          'Multitenant web app with Next.js for workouts, advice, legal, and more',
          'Used Turborepo to manage 5 web applications & 12 shared libraries',
          'Built with the Mantine UI library and Tailwind CSS',
          'Online class sessions enabling real-time communication',
          'Page builder and admin panel for managing content, users, and sellers',
        ],
      },
      Karizor: {
        period: 'Sep 2023 — Mar 2024',
        type: 'Part-time',
        points: [
          'Microservices architecture with Kafka',
          'Developed eight microservices using NestJS & Lumen',
          'Real-time notifications implementation',
          'Device Activity Logger for tracking device activities',
        ],
      },
      Alert: {
        period: 'Jan 2023 — Sep 2023',
        type: 'Part-time',
        points: [
          'Microservices architecture with Kafka & Redis',
          'Developed five microservices using NestJS & Lumen',
          'Real-time notifications implementation',
          'Operator Activity Logger for tracking user actions',
        ],
      },
      Telebourse: {
        period: 'Dec 2020 — Feb 2022',
        type: 'Full-time',
        points: [
          'Web scraping techniques to gather stock market information',
          'Designed and developed various financial charts',
          'Backend with NestJS and Lumen apps, frontend with Nuxt.js',
        ],
      },
      'Behina Gostar Nano': {
        period: 'Nov 2019 — Nov 2020',
        type: 'Full-time',
        points: [
          'Worked on a comprehensive business system project',
          'Developed backend apps using NestJS and Laravel',
          'Built web interfaces using Nuxt.js and Next.js',
        ],
      },
      Parmand: {
        period: 'May 2018 — Sep 2019',
        type: 'Full-time',
        points: [
          'Development of shopping and entertainment projects',
          'Backend with Laravel and NestJS, frontend with Nuxt.js',
          'Integration of payment gateways for secure transactions',
        ],
      },
      'Pardad Pardazesh': {
        period: 'Aug 2017 — May 2018',
        type: 'Full-time',
        points: [
          'Development of the marketer management project',
          'Backend with Lumen and NestJS, frontend with Nuxt.js',
          'Implementation of a dashboard for marketers',
        ],
      },
      'Barname Sazan': {
        period: 'May 2016 — May 2017',
        type: 'Full-time',
        points: [
          'Developed frontend for websites using Blade and React.js',
          'Educational platform and legal website',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Selected work',
    titleBefore: 'Featured',
    titleAccent: 'projects',
    sub: "A selection of platforms, dashboards, and products I've architected and built end-to-end.",
    featured: 'Featured',
    linkLabels: {
      admin: 'admin',
      business: 'business',
      seller: 'seller',
      backoffice: 'backoffice',
      builder: 'builder',
      panel: 'panel',
      dashboard: 'dashboard',
      'demo video': 'demo video',
      'api docs': 'api docs',
      'get the app': 'get the app',
    },
    items: {
      'Couple Nest — Relationship App': {
        name: 'Couple Nest — Relationship App',
        category: 'Mobile · API · Platform',
        description:
          'A couples’ relationship app built around research-backed daily activities, Check-in / Guess / Collab / Chat play loops, scheduled Postbox notes, albums, and memories. I owned the Go (Gin/GORM/PostgreSQL) API, the Next.js backoffice & Activity Studio, the React Native / Expo mobile app, plus Docker-based CI/CD and server operations (May – Oct 2026). The landing page was handled by the product owner.',
      },
      'AllinGo — Aggregator Platform': {
        name: 'AllinGo — Aggregator Platform',
        category: 'Multi Web-App Platform',
        description:
          'A multi-web-app platform aggregating ride, delivery, and food services so users can compare the fastest, cheapest, and most available options in one place. Golang (Gin) backend with Swagger, Redis, Atlas, Bob, and OpenTelemetry; Turborepo frontend (Next.js landing, React + Vite client & admin dashboards).',
      },
      'Avidbizz — Social Media Platform': {
        name: 'Avidbizz — Social Media Platform',
        category: 'Social & Commerce',
        description:
          'A social media platform to help users achieve business goals and enhance visibility. Backend built on a microservices architecture; frontend with Turborepo and Next.js. Features a store, social system, chat, online sessions & classes, management sections, and a website builder.',
      },
      'Khanesarmaye — ERP Dashboard': {
        name: 'Khanesarmaye — ERP Dashboard',
        category: 'ERP & Analytics',
        description:
          'ERP dashboard built for Khanesarmaye, designed to manage landing pages and user registrations with real-time analytics and more.',
      },
      'Intelligent Fire Fighting System': {
        name: 'Intelligent Fire Fighting System',
        category: 'IoT & Microservices',
        description:
          'An online fire safety and emergency services project using IoT for fire monitoring and alerts. Backend built with NestJS and Lumen using a microservices architecture with Kafka as the message broker; frontend developed with Vue.js.',
      },
      'Material & Goods Supply System': {
        name: 'Material & Goods Supply System',
        category: 'B2B Social Network',
        description:
          'A specialized social network for businesses developed with NestJS, Next.js, and Nuxt.js. Includes admin panel, service-provider panel, web app, and mobile app. The backend consists of three Node.js applications communicating via Redis.',
      },
      "Iran's Capital Market": {
        name: "Iran's Capital Market",
        category: 'Fintech & Data',
        description:
          'Web scraping techniques to gather stock market information, plus the design and development of various financial charts. Backend with two Lumen apps and one NestJS app; frontend with Nuxt.js.',
      },
      'Digital Brand Boards': {
        name: 'Digital Brand Boards',
        category: 'Ad-Tech & Microservices',
        description:
          'Digital advertising boards built with NestJS and Lumen, featuring eight microservices. An Android app communicates with the backend to display programs on digital billboards, while the admin panel provides tools for designing ad programs across billboard sizes and scheduling time-based content.',
      },
      'Online Coffee Shop': {
        name: 'Online Coffee Shop',
        category: 'E-Commerce',
        description:
          'Online coffee and coffee-equipment store using Laravel and Nuxt.js. Includes backend, admin panel, and a web app.',
      },
      'Online Flower Shop': {
        name: 'Online Flower Shop',
        category: 'E-Commerce',
        description:
          'Online flower, plant, and gardening equipment store using Laravel and Nuxt.js. Includes backend, vendor panel, admin panel, web app, and mobile app.',
      },
      'Sadeghi Customs': {
        name: 'Sadeghi Customs',
        category: 'Management Panel',
        description:
          'Management panel for Sadeghi Customs, an auto detailing center, using NestJS and Angular. The dashboard was designed and implemented to oversee the center’s activities.',
      },
      'Gym & Athlete Management': {
        name: 'Gym & Athlete Management',
        category: 'Health & Fitness',
        description:
          'Gym management project including sports and nutrition programs, athlete management, and social features. Backend built with NestJS; frontend with Next.js.',
      },
      'Gamely Landing': {
        name: 'Gamely Landing',
        category: 'Landing & UI',
        description:
          'Phase one of a modern, responsive web application built using React, Next.js, and TypeScript. The UI is designed with Mantine UI and Tabler Icons, optimized for both desktop and mobile.',
      },
    },
  },
  opensource: {
    eyebrow: 'Open source',
    titleBefore: 'Repositories &',
    titleAccent: 'libraries',
    sub: 'Reusable building blocks and reference projects — visit my GitHub to explore more.',
    viewGithub: 'View on GitHub',
    items: {
      'Node.js Projects & Libs':
        'A collection of Node.js backend projects and reusable libraries built with modern tooling.',
      'React.js Projects & Libs':
        'A collection of React and Next.js projects and shared UI libraries with a focus on maintainability.',
    },
  },
  writing: {
    eyebrow: 'Writing',
    titleBefore: 'Latest',
    titleAccent: 'posts',
    titleAll: 'All',
    sub: 'Thoughts on tools, frameworks, and building for the modern web — shared on LinkedIn.',
    readPost: 'Read post',
    backHome: 'Back to home',
    items: {
      '4': {
        title: 'Mantine — The React UI Library Built for Maintainability and Scale',
        content:
          'Mantine is a complete and reliable React component library that provides everything required for building large-scale, enterprise-level applications. Its focus on developer experience, easy customization, and long-term maintainability makes it a strong choice for production projects.',
      },
      '3': {
        title: 'Antigravity IDE — A Zero-Friction Environment for Modern Development',
        content:
          'Antigravity IDE is a lightweight development environment designed to remove the common friction points in daily coding tasks. Built for speed and focused, uninterrupted work, it keeps the developer in flow.',
      },
      '2': {
        title: 'Zen Browser — The Fast, Privacy-Focused Browser',
        content:
          'Zen is a high-performance web browser built for the modern user, delivering unparalleled privacy, efficiency, and a distraction-free experience. Designed to keep you focused and secure.',
      },
      '1': {
        title: 'Zed IDE — The Fast, Lightweight Code Editor',
        content:
          'Zed is a high-performance code editor built in Rust, delivering exceptional speed and efficiency for developers. Currently available for Linux and macOS, with Windows support coming soon.',
      },
    },
  },
  contact: {
    eyebrow: 'Get in touch',
    titleBefore: "Let's build something",
    titleAccent: 'great',
    sub: "I'm open to full-time roles, freelance projects, and collaborations. Drop me a line and I'll get back to you soon.",
    telegram: 'Telegram',
    linkedin: 'LinkedIn',
    footerBuilt: 'Built with Next.js & Mantine',
  },
  resume: {
    en: 'CV EN',
    fa: 'CV FA',
    enAria: 'Download English CV',
    faAria: 'Download Persian CV',
  },
  theme: {
    light: 'Switch to light mode',
    dark: 'Switch to dark mode',
  },
  lang: {
    en: 'EN',
    fa: 'فا',
    switchToEn: 'Switch to English',
    switchToFa: 'تغییر به فارسی',
  },
  notFound: {
    title: 'Page not found',
    body: "The page you're looking for doesn't exist or has been moved.",
    back: 'Back to home',
  },
};

export type Dictionary = typeof en;
