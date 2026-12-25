export interface Experience {
  company: string;
  title?: string;
  period: string;
  type: string;
  current?: boolean;
  points: string[];
}

export const AppExperience: Experience[] = [
  {
    company: 'AllinGo',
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
  {
    company: 'Couple Nest',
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
  {
    company: 'Freelance',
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
  {
    company: 'Avid Advice',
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
  {
    company: 'Karizor',
    period: 'Sep 2023 — Mar 2024',
    type: 'Part-time',
    points: [
      'Microservices architecture with Kafka',
      'Developed eight microservices using NestJS & Lumen',
      'Real-time notifications implementation',
      'Device Activity Logger for tracking device activities',
    ],
  },
  {
    company: 'Alert',
    period: 'Jan 2023 — Sep 2023',
    type: 'Part-time',
    points: [
      'Microservices architecture with Kafka & Redis',
      'Developed five microservices using NestJS & Lumen',
      'Real-time notifications implementation',
      'Operator Activity Logger for tracking user actions',
    ],
  },
  {
    company: 'Telebourse',
    period: 'Dec 2020 — Feb 2022',
    type: 'Full-time',
    points: [
      'Web scraping techniques to gather stock market information',
      'Designed and developed various financial charts',
      'Backend with NestJS and Lumen apps, frontend with Nuxt.js',
    ],
  },
  {
    company: 'Behina Gostar Nano',
    period: 'Nov 2019 — Nov 2020',
    type: 'Full-time',
    points: [
      'Worked on a comprehensive business system project',
      'Developed backend apps using NestJS and Laravel',
      'Built web interfaces using Nuxt.js and Next.js',
    ],
  },
  {
    company: 'Parmand',
    period: 'May 2018 — Sep 2019',
    type: 'Full-time',
    points: [
      'Development of shopping and entertainment projects',
      'Backend with Laravel and NestJS, frontend with Nuxt.js',
      'Integration of payment gateways for secure transactions',
    ],
  },
  {
    company: 'Pardad Pardazesh',
    period: 'Aug 2017 — May 2018',
    type: 'Full-time',
    points: [
      'Development of the marketer management project',
      'Backend with Lumen and NestJS, frontend with Nuxt.js',
      'Implementation of a dashboard for marketers',
    ],
  },
  {
    company: 'Barname Sazan',
    period: 'May 2016 — May 2017',
    type: 'Full-time',
    points: [
      'Developed frontend for websites using Blade and React.js',
      'Educational platform and legal website',
    ],
  },
];
