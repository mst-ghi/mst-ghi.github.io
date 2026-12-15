export interface SkillGroup {
  title: string;
  icon: string;
  accent: string;
  skills: string[];
}

export const AppSkills: SkillGroup[] = [
  {
    title: 'Backend (Node.js)',
    icon: 'server',
    accent: 'pink',
    skills: [
      'Node.js',
      'NestJS',
      'TypeORM',
      'Prisma',
      'Custom JWT & ACL',
      'Redis & Caching',
      'Socket.IO',
      'Swagger & API Docs',
      'Kafka',
      'Microservices',
    ],
  },
  {
    title: 'Golang & Cloud',
    icon: 'go',
    accent: 'teal',
    skills: [
      'Golang',
      'Gin',
      'Gorm',
      'Bob (SQL toolkit)',
      'Atlas (DB migrations)',
      'Swagger / OpenAPI',
      'Redis',
      'OpenTelemetry',
      'Middlewares',
      'Schedulers',
      'Microservices',
    ],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    accent: 'purple',
    skills: [
      'React.js',
      'Next.js',
      'Turborepo',
      'React Query',
      'Redux',
      'Zustand',
      'Material UI',
      'Mantine UI',
      'Tailwind CSS',
      'Vite',
      'Nuxt.js',
      'PWA & Mini-Apps',
    ],
  },
  {
    title: 'Architecture & Coding',
    icon: 'code',
    accent: 'blue',
    skills: [
      'Clean Code',
      'Atomic Design',
      'Feature-Driven Design',
      'Monorepo Management',
      'Type-safe Development',
      'Biome · ESLint · Prettier',
      'Husky (Git Hooks)',
      'CI/CD Workflows',
    ],
  },
  {
    title: 'Vibe Coding',
    icon: 'sparkles',
    accent: 'amber',
    skills: ['Claude', 'Cursor', 'Codex', 'OpenCode', 'GitHub Spec-Kit', 'Knowledge Management'],
  },
  {
    title: 'Soft Skills',
    icon: 'users',
    accent: 'green',
    skills: [
      'Technical Communication',
      'Mentoring',
      'Ownership',
      'Problem Solving',
      'Collaboration',
      'Technical Leadership',
    ],
  },
];

// Marquee ticker of core technologies
export const MarqueeSkills: string[] = [
  'Node.js',
  'NestJS',
  'React',
  'Next.js',
  'TypeScript',
  'Golang',
  'Gin',
  'Turborepo',
  'Prisma',
  'Atlas',
  'Bob',
  'Redis',
  'Kafka',
  'OpenTelemetry',
  'Socket.IO',
  'Zustand',
  'Tailwind',
  'Mantine',
  'Docker',
  'Microservices',
  'Cursor',
  'Claude',
  'Codex',
];
