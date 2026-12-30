export const PROFILE = {
  name: "Rajib Hossen",
  role: "Full-Stack Developer",
  academicRole: "Computer Science and Engineering Undergraduate",
  university: "Bangladesh University",
  location: "Dhaka, Bangladesh",
  shortIntro:
    "CSE undergraduate at Bangladesh University building type-safe React and Next.js interfaces backed by Express REST APIs and relational PostgreSQL databases.",
  githubUrl: "https://github.com/rajib-hossen-360",
  linkedinUrl: "https://linkedin.com/in/rajib-hossen",
  placeholders: {
    email: "your-verified-email@example.com [Placeholder — update before submission]",
    phone: "+880 1XXX-XXXXXX [Placeholder — update before submission]",
    bscDates: "[Placeholder: e.g., 2023 – Present]",
    cgpa: "[Placeholder: Current CGPA / Expected Graduation]",
    previousEducation: "[Placeholder: Higher Secondary (HSC) Institution & Year]",
    teachingOrOtherExperience:
      "[Placeholder: Add private tutoring, club volunteering, or other non-technical experience with verified dates if applicable]",
    profilePhotoPath: "frontend/public/images/rajib-profile.jpg",
    resumePdfPath: "frontend/public/resume/Rajib-Hossen-Resume.pdf",
    videoResumePath: "frontend/public/video/rajib-video-resume.mp4",
    videoPosterPath: "frontend/public/video/video-resume-poster.svg",
  },
  coreTechnologies: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MySQL",
    "Prisma",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ],
};

export interface SkillItem {
  name: string;
  roleInStack: string;
  usageContext: string;
  projects: string[];
  layer: "frontend" | "backend" | "database" | "language" | "tooling";
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    code: "CAT-01",
    title: "Frontend Development",
    summary:
      "Component-driven user interfaces, App Router layouts, accessible forms, and responsive client state management.",
    items: [
      {
        name: "React",
        roleInStack: "Primary UI Library",
        usageContext: "Reusable hooks, controlled modals/drawers, and multi-route client applications.",
        projects: ["Student Management System", "Frametech", "Hero IO"],
        layer: "frontend",
      },
      {
        name: "Next.js (App Router)",
        roleInStack: "Full-Stack React Framework",
        usageContext: "Server & client component boundaries, dynamic [slug] routes, SSR metadata, and cookie-backed i18n.",
        projects: ["Student Management System", "Frametech"],
        layer: "frontend",
      },
      {
        name: "Tailwind CSS",
        roleInStack: "Design Token & Layout Engine",
        usageContext: "Responsive grid systems, editorial typography tokens, and accessible utility styling.",
        projects: ["Student Management System", "Frametech", "Hero IO"],
        layer: "frontend",
      },
      {
        name: "Recharts & Radix UI",
        roleInStack: "Data Visualization & Primitives",
        usageContext: "Interactive rating breakdown charts, revenue/attendance dashboards, and accessible overlays.",
        projects: ["Student Management System", "Frametech", "Hero IO"],
        layer: "frontend",
      },
    ],
  },
  {
    id: "backend",
    code: "CAT-02",
    title: "Backend Development",
    summary:
      "Layered REST APIs, request validation, authentication boundaries, security middleware, and integration tests.",
    items: [
      {
        name: "Node.js",
        roleInStack: "Server Runtime",
        usageContext: "TypeScript API servers, graceful shutdown handling, and CLI database scripts.",
        projects: ["EventHive API", "Student Management System"],
        layer: "backend",
      },
      {
        name: "Express.js",
        roleInStack: "HTTP Routing & Middleware",
        usageContext: "Modular route/controller/service layers, Helmet security headers, CORS policies, and rate limiting.",
        projects: ["EventHive API", "Student Management System"],
        layer: "backend",
      },
      {
        name: "Zod",
        roleInStack: "Runtime Schema Validation",
        usageContext: "Validating request body, route params, query strings, and environment variables at boundaries.",
        projects: ["EventHive API", "Student Management System"],
        layer: "backend",
      },
      {
        name: "JWT & bcrypt",
        roleInStack: "Authentication & RBAC",
        usageContext: "Stateless token verification, salted password hashing, and multi-role route authorization.",
        projects: ["EventHive API", "Student Management System"],
        layer: "backend",
      },
    ],
  },
  {
    id: "database",
    code: "CAT-03",
    title: "Database",
    summary:
      "Relational modeling, schema constraints, transactional concurrency control, and serverless-ready migrations.",
    items: [
      {
        name: "PostgreSQL (Neon)",
        roleInStack: "Primary Relational Engine",
        usageContext: "CHECK/FK constraints, SELECT ... FOR UPDATE row locking, composite keys, and pooled Neon endpoints.",
        projects: ["EventHive API", "Student Management System"],
        layer: "database",
      },
      {
        name: "Prisma ORM",
        roleInStack: "Type-Safe Schema & Migrations",
        usageContext: "Prisma 7 schema modeling, @prisma/adapter-pg setup, versioned migrations, and seed scripts.",
        projects: ["Student Management System"],
        layer: "database",
      },
      {
        name: "Native pg Pool (SQL)",
        roleInStack: "Parameterized SQL Driver",
        usageContext: "Explicit BEGIN/COMMIT/ROLLBACK transaction blocks and parameterized $1/$2 queries without ORM overhead.",
        projects: ["EventHive API"],
        layer: "database",
      },
      {
        name: "MySQL",
        roleInStack: "Relational SQL Foundation",
        usageContext: "Relational table design, joins, normalization, and SQL query coursework and practice.",
        projects: ["Academic & SQL Practice"],
        layer: "database",
      },
    ],
  },
  {
    id: "languages",
    code: "CAT-04",
    title: "Programming Languages",
    summary:
      "Strong static typing for application contracts alongside core web and foundational languages.",
    items: [
      {
        name: "TypeScript",
        roleInStack: "Primary Application Language",
        usageContext: "Strict-mode APIs, Express request augmentation, shared domain interfaces, and React components.",
        projects: ["EventHive API", "Student Management System", "Frametech"],
        layer: "language",
      },
      {
        name: "JavaScript (ES2022+)",
        roleInStack: "Core Web Language",
        usageContext: "React client applications, async workflows, browser storage helpers, and Vite builds.",
        projects: ["Hero IO", "Early Web Projects"],
        layer: "language",
      },
      {
        name: "SQL",
        roleInStack: "Declarative Data Language",
        usageContext: "DDL constraints, analytical joins, aggregations, triggers, and transaction-safe updates.",
        projects: ["EventHive API", "Student Management System"],
        layer: "language",
      },
    ],
  },
  {
    id: "tools",
    code: "CAT-05",
    title: "Tools and Platforms",
    summary:
      "Version control, automated API verification, bundlers, and independent frontend/backend hosting.",
    items: [
      {
        name: "Git & GitHub",
        roleInStack: "Version Control & Collaboration",
        usageContext: "Feature branching, structured documentation, and repository maintenance across 30+ public repos.",
        projects: ["EventHive API", "Student Management System", "Frametech", "Hero IO"],
        layer: "tooling",
      },
      {
        name: "Vitest & Supertest",
        roleInStack: "Automated Testing",
        usageContext: "End-to-end HTTP endpoint integration tests covering RBAC, validation errors, and persistence.",
        projects: ["EventHive API", "Student Management System"],
        layer: "tooling",
      },
      {
        name: "Vercel & Render",
        roleInStack: "Production Hosting",
        usageContext: "Deploying Next.js frontends on Vercel and Node.js/Express backend services on Render.",
        projects: ["EventHive API", "Student Management System", "Frametech", "Hero IO"],
        layer: "tooling",
      },
      {
        name: "Vite & ESLint",
        roleInStack: "Build & Code Quality",
        usageContext: "Fast SPA bundling, TypeScript type checking, and static lint checks before builds.",
        projects: ["Hero IO", "Student Management System"],
        layer: "tooling",
      },
    ],
  },
];
