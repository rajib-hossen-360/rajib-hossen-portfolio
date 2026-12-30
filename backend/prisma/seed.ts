import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL or DIRECT_URL is required to run seed");
}

const isLocalDatabase =
  connectionString.includes("localhost") ||
  connectionString.includes("127.0.0.1");

const pool = new Pool({
  connectionString,
  ssl:
    !isLocalDatabase && !connectionString.includes("sslmode=")
      ? { rejectUnauthorized: false }
      : undefined,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const PROJECTS_DATA = [
  {
    indexCode: "PRJ-01",
    title: "EventHive API",
    slug: "eventhive-api",
    category: "Backend API",
    role: "Backend Architect & API Developer",
    shortDescription:
      "Modular event and ticket booking REST API built with Express 5, TypeScript, and PostgreSQL featuring JWT auth, RBAC, and transactional seat locking.",
    fullDescription:
      "EventHive API is a layered RESTful backend service designed for publishing community events, managing seat inventory, and processing ticket bookings safely under concurrent requests. Rather than relying on an ORM, it uses native pg Pool queries with strict parameterized SQL ($1, $2), database-level CHECK and foreign-key constraints, and explicit transaction boundaries.",
    problemStatement:
      "Ticket booking endpoints fail under concurrent load when seat availability checks and seat decrements happen in separate queries without row locking. Additionally, organizer and attendee permissions must stay strictly isolated so users cannot modify another organizer's events or book tickets for their own listings.",
    contribution:
      "Designed the PostgreSQL schema, built the modular route -> controller -> service -> repository architecture in strict TypeScript, implemented JWT + bcrypt authentication, wrote transactional booking/cancellation services, and authored automated Vitest + Supertest integration tests covering all 10 API endpoints.",
    thumbnail: "/projects/eventhive-cover.svg",
    technologies: [
      "Node.js",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
      "Neon",
      "pg (Pool)",
      "Zod",
      "JWT",
      "bcrypt",
      "Vitest",
      "Supertest",
    ],
    features: [
      "JWT signup and login with bcrypt password hashing (10 salt rounds) and flexible Bearer or raw token parsing",
      "Role-Based Access Control separating attendee and organizer capabilities with ownership verification",
      "PostgreSQL transactions (BEGIN/COMMIT/ROLLBACK) using SELECT ... FOR UPDATE row locking to prevent race conditions",
      "Automatic available_seats recalculation on event capacity edits and seat restoration upon booking cancellation",
      "Public event listing with case-insensitive partial search (ILIKE) across titles and descriptions",
      "Centralized Zod validation middleware for body, params, and query inputs with custom AppError responses",
    ],
    technicalDecisions: [
      "Selected native pg Pool with parameterized raw SQL over an ORM to maintain full control over row-level locks and PostgreSQL constraint behavior.",
      "Calculated total_price in integer cents before converting to fixed two-decimal strings to avoid IEEE 754 floating-point drift.",
      "Verified resource existence (404) before checking organizer or attendee ownership (403) on :id mutations.",
    ],
    challenges: [
      "Preventing concurrent seat overbooking: Resolved by wrapping ticket creation and cancellation in withTransaction and acquiring an exclusive row lock via SELECT ... FOR UPDATE before reading available_seats.",
      "Maintaining valid seat counts when organizers edit total_seats: Solved inside a transaction by counting confirmed tickets sold and rejecting updates that reduce capacity below committed reservations.",
      "Compiling TypeScript on Render when NODE_ENV=production skips devDependencies: Resolved by configuring the build command to include devDependencies before running tsc.",
    ],
    futureImprovements: [
      "Add cursor or offset pagination and date-range filters on public event listings",
      "Build a companion Next.js organizer and attendee dashboard consuming the REST API",
      "Add rate limiting and refresh-token rotation for long-lived sessions",
    ],
    liveUrl: "https://eventhive-api-kp4c.onrender.com",
    githubUrl: "https://github.com/rajib-hossen-360/eventhive-api-A2",
    featured: true,
    sortOrder: 1,
  },
  {
    indexCode: "PRJ-02",
    title: "Student Management System",
    slug: "student-management-system",
    category: "Full-Stack",
    role: "Full-Stack Engineer & Database Designer",
    shortDescription:
      "Multi-tenant coaching center management platform with 6 role-based portals, admissions, attendance, exams, manual fee ledger, and bilingual EN/BN UI.",
    fullDescription:
      "Built for Bright Future Coaching Center (Dhaka, Bangladesh), this full-stack platform brings student enrollment, batch routines, daily attendance, examination marks and merit lists, notices, admissions, and an append-only fee payment ledger into one multi-tenant PostgreSQL architecture. The frontend runs on Next.js 15 App Router and the backend runs on Express with Prisma ORM 7.",
    problemStatement:
      "Coaching centers often track admissions, batch rosters, attendance sheets, exam grades, and monthly tuition payments across disconnected spreadsheets, leading to missing fee history, manual grading errors, and lack of scoped visibility for teachers, students, and guardians.",
    contribution:
      "Architected the 18-model multi-tenant Prisma schema with composite foreign keys and SQL CHECK constraints, implemented backend JWT + 6-role RBAC modules, built Next.js App Router views with Recharts analytics and global English/Bengali i18n, and added Vitest + Supertest security and workflow suites. Backend health check is live at https://student-management-backend-sooty.vercel.app/api/v1/health.",
    thumbnail: "/projects/student-management-cover.svg",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Neon",
      "Prisma 7",
      "Zod",
      "JWT",
      "Helmet",
      "Recharts",
      "Vitest",
    ],
    features: [
      "Six role-scoped portals: SUPER_ADMIN, CENTER_OWNER, ADMIN_STAFF, TEACHER, STUDENT, and GUARDIAN (with multi-student switching)",
      "Multi-tenant isolation via composite foreign keys referencing (tenantId, ...) and server-derived JWT tenant context",
      "Admission enquiries and conversion pipeline generating ADM-YYYY-XXXX applications and atomic enrollment into student, batch, and fee records",
      "Batch attendance sheets (PRESENT, LATE, ABSENT, ON_LEAVE) with bulk marking and enrollment verification",
      "Examinations, server-validated marks sheets, automatic grade/percentage calculation, merit lists, and audited post-publish corrections",
      "Manual fee generation and append-only PAYMENT / REVERSAL / ADJUSTMENT ledger supporting Cash, bKash, Nagad, and Bank Transfer with printable bilingual receipts",
      "Global English and Bengali (en | bn) toggle persisted via SSR cookies so initial renders match the active language without flashing",
    ],
    technicalDecisions: [
      "Used Prisma 7 with @prisma/adapter-pg and separate pooled runtime URLs (DATABASE_URL) and direct migration URLs (DIRECT_URL) in prisma.config.ts.",
      "Protected sensitive financial data with role checks hiding student feeSummary payloads from TEACHER accounts and classmates' contact details from STUDENT accounts.",
      "Implemented dual IP + normalized-account rate limiting on authentication endpoints and helmet security headers alongside strict CORS origins.",
    ],
    challenges: [
      "Preventing language flicker during SSR in Bengali mode: Resolved by storing the bfcc_locale preference in a cookie and reading it on the server so <html lang> hydrates accurately.",
      "Avoiding non-fatal pg SSL alias warnings on Neon serverless cold starts: Addressed by documenting and configuring sslmode=verify-full for pooled and direct endpoints.",
      "Serverless rate-limit scope: Documented the bounded in-memory Map limiter as a per-instance demo baseline and outlined Upstash Redis/Vercel KV for commercial multi-instance scaling.",
    ],
    futureImprovements: [
      "Migrate client bearer token storage from localStorage to HttpOnly cookies with CSRF protection",
      "Replace per-instance in-memory rate-limit buckets with a shared distributed store such as Redis",
      "Integrate verified online payment gateway webhooks and SMS/email notifications if commercialized",
    ],
    liveUrl: "https://student-management-frontend-sepia-eight.vercel.app",
    githubUrl: "https://github.com/rajib-hossen-360/student-management-system",
    featured: true,
    sortOrder: 2,
  },
  {
    indexCode: "PRJ-03",
    title: "Frametech",
    slug: "frametech",
    category: "Frontend",
    role: "Frontend Developer",
    shortDescription:
      "Consumer electronics and computing storefront built with Next.js, TypeScript, and Tailwind CSS featuring live search, cart/wishlist drawers, PC Builder, and AC BTU Calculator.",
    fullDescription:
      "Frametech is a high-contrast e-commerce storefront designed for consumer electronics, Apple devices, computing hardware, and home appliances. It combines a structured mega-menu navigation system, live dropdown product filtering, slide-over shopping drawers, and built-in hardware planning calculators in a fast client-interactive Next.js App Router experience.",
    problemStatement:
      "Electronics shoppers comparing laptops, PC components, and home appliances often need quick inline tools—such as estimating PC build cost or sizing an air conditioner for room square footage—alongside fast category discovery without reloading pages.",
    contribution:
      "Implemented the Next.js App Router storefront layout, sticky search bar and 13-category navigation header, tabbed product carousels, interactive slide-over Cart and Wishlist drawers, Quick View modal, and the ToolsModal housing the PC Builder, AC BTU Calculator, and flagship comparison view.",
    thumbnail: "/projects/frametech-cover.svg",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Radix UI",
      "Lucide Icons",
    ],
    features: [
      "Sticky header with live dropdown search matching product name, brand, category, and tab",
      "13-category desktop mega-menu, mobile slide-out drawer, and responsive bottom navigation bar",
      "Interactive Quick View modal, slide-over Shopping Cart with quantity/subtotal state, and Wishlist drawer with move-to-cart",
      "Quick PC Builder tool allowing CPU and GPU selection with estimated BDT total and direct add-to-cart",
      "AC BTU Calculator calculating recommended cooling tonnage (1.0 / 1.5 / 2.0 Ton) and BTU from room square footage",
      "Clean isolation of sample store contact and outlet fixtures inside lib/store-data.ts",
    ],
    technicalDecisions: [
      "Derived filtered product lists and search results with React useMemo to keep rapid category switching and keystroke filtering smooth.",
      "Organized storefront modules into focused components under components/store/ alongside reusable UI primitives.",
    ],
    challenges: [
      "Coordinating overlapping UI overlays (search dropdown, mobile drawer, quick view, cart, wishlist, and utility tools): Handled through explicit state transitions and click-outside backdrop handlers.",
      "Communicating demo boundaries clearly: Separated sample outlet constants and labeled checkout as a non-transactional preview flow.",
    ],
    futureImprovements: [
      "Back the product catalog, user accounts, and order checkout with a PostgreSQL + Express API",
      "Expand the PC Builder with motherboard, RAM, PSU wattage compatibility checks, and persistent saved builds",
    ],
    liveUrl: "https://frametech-black.vercel.app",
    githubUrl: "https://github.com/rajib-hossen-360/frametech",
    featured: true,
    sortOrder: 3,
  },
  {
    indexCode: "PRJ-04",
    title: "Hero IO",
    slug: "hero-io",
    category: "Frontend",
    role: "Frontend Developer",
    shortDescription:
      "App discovery and analytics marketplace built with React, Vite, Tailwind CSS, and Recharts with live search, sorting, rating charts, and localStorage install tracking.",
    fullDescription:
      "Hero IO is a multi-route React application marketplace where users can browse trending applications, search and sort the catalog by rating or download counts, inspect per-app rating breakdowns via interactive Recharts visualizations, and manage installed apps locally across browser reloads.",
    problemStatement:
      "Creating an intuitive catalog browsing experience requires synchronized state between discovery views, individual detail pages, and an installed-apps management view without losing user selections on refresh.",
    contribution:
      "Built the React Router application pages (Home, Apps, AppDetails, Installation, NotFound), implemented Recharts rating distribution charts, created a custom useDocumentTitle hook, and wired browser localStorage helpers with toast notifications.",
    thumbnail: "/projects/hero-io-cover.svg",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS v4",
      "React Router",
      "Recharts",
      "React Toastify",
      "Lucide Icons",
      "localStorage",
    ],
    features: [
      "Multi-route navigation across Home, All Apps, App Details, Installation Manager, and a custom 404 fallback",
      "Real-time search by application title or publisher name paired with download and rating sorting",
      "Interactive star-rating distribution BarChart rendered with Recharts ResponsiveContainer",
      "One-click install and uninstall workflow persisted in browser localStorage with toast feedback",
      "Custom useDocumentTitle hook dynamically updating page titles per route",
    ],
    technicalDecisions: [
      "Centralized localStorage read/write logic in src/utils/localStorage.js so AppDetails and Installation pages stay synchronized.",
      "Used useMemo for search and sort derivations in Apps.jsx to avoid unnecessary filtering work on unrelated renders.",
    ],
    challenges: [
      "Synchronizing install status between /apps/:id and /installation without global state libraries: Resolved with shared localStorage helpers read on mount and updated on user actions.",
    ],
    futureImprovements: [
      "Connect catalog items and user reviews to a backend database instead of static JSON",
      "Add category tags and server-side search pagination",
    ],
    liveUrl: "https://hero-io-psi.vercel.app",
    githubUrl: "https://github.com/rajib-hossen-360/hero-io",
    featured: true,
    sortOrder: 4,
  },
];

const TOPICS_DATA = [
  { name: "Learning Journey", slug: "learning-journey" },
  { name: "Full-Stack Engineering", slug: "full-stack-engineering" },
  { name: "PostgreSQL & SQL", slug: "postgresql-sql" },
  { name: "Backend Architecture", slug: "backend-architecture" },
];

const BLOGS_DATA = [
  {
    issueCode: "JOURNAL-01",
    title: "How I Started My Programming Journey",
    slug: "how-i-started-my-programming-journey",
    excerpt:
      "From opening my first HTML files out of curiosity to studying Computer Science and Engineering at Bangladesh University and building real web applications.",
    coverImage: "/blog/journey-cover.svg",
    readingTime: 4,
    published: true,
    publishedAt: new Date("2026-11-18T10:00:00.000Z"),
    topicSlugs: ["learning-journey"],
    content: `Like many students who end up enjoying software development, my introduction to programming did not start with complex architectures or production servers. It started with small HTML files, basic CSS stylesheets, and the quiet satisfaction of seeing something appear in a browser because I wrote the markup myself.

Early on, I spent time experimenting with page structure, forms, and simple styling. Whenever a layout broke or an alignment looked wrong, fixing it forced me to slow down and figure out why the browser behaved the way it did. That curiosity eventually carried me into JavaScript, where static pages stopped being just documents and started responding to user input.

As I wrote more pages and small UI exercises, keeping track of styling rules and repeated markup pushed me to study JavaScript and structured software engineering more seriously. Entering the Computer Science and Engineering undergraduate program at Bangladesh University gave me a clearer path to connect browser development with core programming concepts.

Studying Computer Science and Engineering at Bangladesh University in Dhaka gave that early curiosity a broader foundation. Coursework around programming fundamentals, data structures, and database concepts helped me connect the dots between what happens in a browser interface and how data is structured underneath. At the same time, building practical projects outside class taught me lessons that reading slides alone never could: naming files thoughtfully, debugging state mismatches, and reading documentation carefully instead of guessing.

One of my first bigger leaps in frontend development was working with React and Tailwind CSS—projects like Hero IO and later Frametech. In Hero IO, managing route transitions, search filters, sorting, Recharts visualizations, and localStorage persistence showed me how component boundaries affect maintainability. When state logic is tangled inside JSX, small UI edits create unexpected bugs. When helper functions and hooks stay focused, changes become predictable.

Looking back at those early repositories compared to what I build now, the biggest lesson is consistency rather than speed. Every project exposed a gap in my understanding—first CSS layout, then React state, then TypeScript types, and eventually relational databases. Treating each gap as something to study calmly rather than rush past has made the biggest difference in how I write software today.`,
  },
  {
    issueCode: "JOURNAL-02",
    title: "Moving from Frontend Development Toward Full-Stack Engineering",
    slug: "moving-from-frontend-to-full-stack-engineering",
    excerpt:
      "What changed in my mindset when static JSON and browser localStorage were no longer enough—and what building EventHive and a multi-tenant coaching system taught me.",
    coverImage: "/blog/fullstack-cover.svg",
    readingTime: 5,
    published: true,
    publishedAt: new Date("2026-12-22T10:00:00.000Z"),
    topicSlugs: ["full-stack-engineering", "backend-architecture"],
    content: `For a while, most of my projects lived entirely in the browser. Even when an interface looked complete—with search bars, modals, carts, or interactive filters—its persistence stopped at localStorage or static TypeScript arrays. Moving from frontend work toward full-stack engineering meant confronting everything that happens after a user clicks Submit.

The real turning point came when I built EventHive API with Node.js, Express 5, TypeScript, and PostgreSQL. Writing backend code forced me to think in terms of invariants rather than just views. On the frontend, disabling a button hides an invalid action from most users; on the backend, any client can send malformed JSON, invalid route parameters, expired tokens, or concurrent requests at the exact same millisecond.

Building the ticket booking flow in EventHive made that concrete. A naive check that reads available seats, verifies there are enough, and updates the row in a separate query looks fine during single-user testing. Under concurrent requests, two transactions can read the same seat count and oversell an event. Wrapping the reservation in a PostgreSQL transaction with SELECT ... FOR UPDATE row locking, computing total_price in integer cents, and enforcing CHECK constraints directly in the schema taught me that data integrity belongs in the database and service layer—not just in UI validation.

That mindset carried directly into the Student Management System project for Bright Future Coaching Center. Moving from a single-tenant API to an 18-model multi-tenant platform with six roles—ranging from platform super admin down to teachers, students, and guardians—required thinking carefully about authorization boundaries, append-only fee payment ledgers, and Next.js SSR behavior. Even small details, like reading a locale cookie on the server so Bengali mode renders without flashing English first, reminded me how tightly frontend UX and backend architecture depend on each other.

Looking ahead, my priority is strengthening backend reliability and full-stack testing practices across projects like EventHive API and Student Management System—writing thorough Vitest and Supertest suites, improving PostgreSQL query structure with both pg Pool and Prisma, and deploying predictable production services.

Full-stack engineering did not replace my interest in UI craft; it made my frontend work more grounded. Knowing how requests are validated, rate-limited, queried, and persisted in PostgreSQL helps me design cleaner contracts on both sides of the wire.`,
  },
  {
    issueCode: "JOURNAL-03",
    title: "Why Learning Raw SQL First Changed How I Use Prisma",
    slug: "why-learning-raw-sql-first-changed-how-i-use-prisma",
    excerpt:
      "Reflections on writing parameterized pg Pool queries in EventHive before adopting Prisma ORM 7 and Neon PostgreSQL in a multi-tenant application.",
    coverImage: "/blog/sql-prisma-cover.svg",
    readingTime: 4,
    published: true,
    publishedAt: new Date("2026-12-27T10:00:00.000Z"),
    topicSlugs: ["postgresql-sql", "backend-architecture"],
    content: `Developers often debate whether to start with raw SQL or jump straight into an ORM. Having built EventHive API with the native pg driver first and later built a 18-table system with Prisma 7, I am glad I learned SQL constraints and parameterized queries before reaching for schema abstractions.

In EventHive, every query was written explicitly using pg Pool and $1/$2 placeholders. That meant seeing firsthand how foreign keys restrict deletions, how UNIQUE and CHECK constraints catch invalid state even if application logic misses an edge case, and how row locks serialize competing writes. When something failed in PostgreSQL, the SQLSTATE code (like 23505 for unique violations or 23514 for check constraints) pointed directly to the underlying rule.

When I moved to Prisma 7 in the Student Management System, the ORM saved enormous boilerplate across dozens of endpoints—especially for typed nested queries and schema migrations. Yet SQL fundamentals still mattered every day. Multi-tenant isolation relied on composite foreign keys referencing (tenantId, id) and explicit SQL CHECK constraints stored alongside migrations. Configuring Prisma with Neon PostgreSQL also meant understanding the difference between a pooled runtime connection string (DATABASE_URL) and an unpooled direct endpoint (DIRECT_URL) needed by prisma migrate deploy.

An ORM is at its best when you treat it as a productivity layer over a relational model you genuinely understand—not as a black box that hides the database.`,
  },
];

const ENGINEERING_NOTES_DATA = [
  {
    issueNumber: "NOTE-01",
    title: "Serializing Concurrent Ticket Reservations with SELECT ... FOR UPDATE",
    slug: "serializing-concurrent-ticket-reservations",
    category: "Concurrency & SQL",
    summary:
      "Why application-level seat checks fail under concurrent booking requests and how row-level locking inside a transaction preserves seat inventory.",
    lesson:
      "Reading available_seats before decrementing in a separate query creates a classic time-of-check to time-of-use race condition. Acquiring SELECT ... FOR UPDATE inside BEGIN/COMMIT forces competing transactions for the same event row to serialize until the first transaction commits or rolls back.",
    contextNote:
      "Applied in EventHive API (booking.service.ts -> withTransaction + findEventForUpdate) and verified with transactional PostgreSQL trigger tests in eventHive-database.",
    projectSlug: "eventhive-api",
    sortOrder: 1,
  },
  {
    issueNumber: "NOTE-02",
    title: "Checking Resource Existence (404) Before Ownership (403)",
    slug: "checking-existence-before-ownership",
    category: "API Design",
    summary:
      "Ordering authorization and lookup checks consistently on parameterized :id routes prevents misleading 403 responses for nonexistent resources.",
    lesson:
      "When handling PATCH or DELETE on /events/:id or /bookings/:id/cancel, verify that the target row exists first (returning 404 Not Found) before verifying role and owner ID (returning 403 Forbidden). Mixing the order or masking missing records as 403 confuses API consumers and integration test suites.",
    contextNote:
      "Implemented across event.service.ts and booking.service.ts in EventHive API.",
    projectSlug: "eventhive-api",
    sortOrder: 2,
  },
  {
    issueNumber: "NOTE-03",
    title: "Separating Pooled Queries from Direct Migration Endpoints in Prisma 7",
    slug: "pooled-vs-direct-endpoints-prisma-neon",
    category: "Database Ops",
    summary:
      "Configuring @prisma/adapter-pg with Neon pooled URLs at runtime while pointing prisma.config.ts to DIRECT_URL for schema migrations.",
    lesson:
      "Serverless-friendly connection poolers (like Neon's -pooler host) optimize runtime query throughput, whereas Prisma schema migrations require direct unpooled connections and advisory lock support. Keeping DATABASE_URL for the pg Pool adapter and DIRECT_URL in prisma.config.ts avoids migration lock failures, and sslmode=verify-full avoids pg SSL mode deprecation warnings.",
    contextNote:
      "Verified in Student Management System (prisma.config.ts & src/config/prisma.ts) and carried into this portfolio's backend.",
    projectSlug: "student-management-system",
    sortOrder: 3,
  },
  {
    issueNumber: "NOTE-04",
    title: "Eliminating Bilingual SSR Flash with Cookie-Derived <html lang>",
    slug: "eliminating-bilingual-ssr-flash",
    category: "Frontend Architecture",
    summary:
      "Persisting user language selection in an HTTP cookie instead of client-only localStorage so Next.js App Router renders the right locale on first paint.",
    lesson:
      "If a Next.js app stores UI language only in localStorage, the server renders the default English tree first and flickers briefly after hydration. Reading a lightweight locale cookie inside the root layout allows SSR output to match the user's selected language immediately.",
    contextNote:
      "Implemented via bfcc_locale cookie + LanguageProvider in Student Management System.",
    projectSlug: "student-management-system",
    sortOrder: 4,
  },
  {
    issueNumber: "NOTE-05",
    title: "Isolating Persistence Helpers Behind Thin Client Storage Modules",
    slug: "isolating-client-persistence-helpers",
    category: "Frontend State",
    summary:
      "Wrapping localStorage reads and memoized derived state cleanly in dedicated helpers rather than scattering JSON parsing across UI components.",
    lesson:
      "In Hero IO, placing getInstalledAppIds, addInstalledApp, and removeInstalledApp inside src/utils/localStorage.js kept AppDetails and Installation pages decoupled from storage serialization details and made future replacement with a REST API straightforward.",
    contextNote:
      "Applied in Hero IO (src/utils/localStorage.js) alongside useMemo catalog filtering in Frametech.",
    projectSlug: "hero-io",
    sortOrder: 5,
  },
];

async function seed() {
  console.log("Seeding portfolio database...");

  const projectSlugToId = new Map<string, string>();

  for (const project of PROJECTS_DATA) {
    const saved = await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        indexCode: project.indexCode,
        title: project.title,
        category: project.category,
        role: project.role,
        shortDescription: project.shortDescription,
        fullDescription: project.fullDescription,
        problemStatement: project.problemStatement,
        contribution: project.contribution,
        thumbnail: project.thumbnail,
        technologies: project.technologies,
        features: project.features,
        technicalDecisions: project.technicalDecisions,
        challenges: project.challenges,
        futureImprovements: project.futureImprovements,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        featured: project.featured,
        sortOrder: project.sortOrder,
      },
      create: project,
    });
    projectSlugToId.set(saved.slug, saved.id);
  }

  const topicSlugToId = new Map<string, string>();
  for (const topic of TOPICS_DATA) {
    const savedTopic = await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: { name: topic.name },
      create: topic,
    });
    topicSlugToId.set(savedTopic.slug, savedTopic.id);
  }

  for (const blog of BLOGS_DATA) {
    const { topicSlugs, ...postData } = blog;
    const savedPost = await prisma.blogPost.upsert({
      where: { slug: postData.slug },
      update: {
        issueCode: postData.issueCode,
        title: postData.title,
        excerpt: postData.excerpt,
        content: postData.content,
        coverImage: postData.coverImage,
        readingTime: postData.readingTime,
        published: postData.published,
        publishedAt: postData.publishedAt,
      },
      create: postData,
    });

    await prisma.blogPostTopic.deleteMany({
      where: { blogPostId: savedPost.id },
    });

    for (const topicSlug of topicSlugs) {
      const topicId = topicSlugToId.get(topicSlug);
      if (topicId) {
        await prisma.blogPostTopic.create({
          data: {
            blogPostId: savedPost.id,
            topicId,
          },
        });
      }
    }
  }

  for (const note of ENGINEERING_NOTES_DATA) {
    const { projectSlug, ...noteData } = note;
    const projectId = projectSlug ? projectSlugToId.get(projectSlug) ?? null : null;

    await prisma.engineeringNote.upsert({
      where: { slug: noteData.slug },
      update: {
        issueNumber: noteData.issueNumber,
        title: noteData.title,
        category: noteData.category,
        summary: noteData.summary,
        lesson: noteData.lesson,
        contextNote: noteData.contextNote,
        sortOrder: noteData.sortOrder,
        projectId,
        published: true,
      },
      create: {
        ...noteData,
        projectId,
        published: true,
      },
    });
  }

  console.log(
    `Seed complete: ${PROJECTS_DATA.length} projects, ${BLOGS_DATA.length} blogs, ${ENGINEERING_NOTES_DATA.length} engineering notes.`
  );
}

seed()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
