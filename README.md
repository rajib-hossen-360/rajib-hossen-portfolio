# Rajib Hossen — Full-Stack Developer Portfolio

A multi-page, database-driven personal developer portfolio designed in an **Editorial Engineering Journal** aesthetic and built with **Next.js App Router**, **Express.js**, **Prisma ORM 7**, and **PostgreSQL (Neon-ready)**.

## Repository Structure

```text
rajib-portfolio/
├── backend/                  # Express + TypeScript + Prisma + PostgreSQL REST API
│   ├── prisma/
│   │   ├── migrations/       # Versioned Prisma SQL migrations
│   │   ├── schema.prisma     # Relational schema (Project, BlogPost, Topic, EngineeringNote, ContactMessage)
│   │   └── seed.ts           # Verified projects, personal essays, and engineering notes seed
│   ├── src/
│   │   ├── config/           # Zod env validation & pg Pool / Prisma client setup
│   │   ├── middleware/       # Zod validation, contact rate limiting, error handling
│   │   ├── modules/          # health, projects, blogs, notes, contact
│   │   ├── utils/            # AppError & JSON response helpers
│   │   ├── app.ts            # Express app factory (Helmet, CORS, routing)
│   │   └── server.ts         # HTTP server startup & graceful shutdown
│   ├── tests/                # Vitest + Supertest integration & rate-limit tests
│   ├── .env.example
│   └── prisma.config.ts
├── frontend/                 # Next.js 15 App Router + TypeScript + Tailwind CSS v4
│   ├── public/
│   │   ├── images/           # Profile portrait (rajib-profile.jpg)
│   │   ├── projects/         # Architectural schematic cover SVGs
│   │   ├── blog/             # Journal cover SVGs
│   │   └── video/            # Video resume poster & optional MP4 location
│   ├── src/
│   │   ├── app/              # /, /about, /skills, /projects, /projects/[slug], /blog, /blog/[slug], /engineering-notes, /video-resume, /contact
│   │   ├── components/       # Navbar, Footer, ProjectCard, SkillsArchitectureMap, ContactForm, ResumeControls, VideoResumePlayer
│   │   ├── lib/              # API client, centralized PROFILE constants, local asset detector
│   │   └── types/            # Shared TypeScript models
│   └── .env.example
└── render.yaml               # Render deployment blueprint for backend
```

---

## Routes Implemented

| Route | Description | Data Source |
| :--- | :--- | :--- |
| `/` | Hero masthead, authentic portrait, profile summary controls, featured projects, about/skills previews, journal/notes preview, contact CTA | PostgreSQL via API + `PROFILE` |
| `/about` | Biography, programming journey, transition to full-stack, Bangladesh University CSE undergraduate details, direct contact | Verified `PROFILE` data |
| `/skills` | Interactive 5-layer system capability map across Frontend, Backend, Database, Languages, and Tools (no percentage bars) | Structured verified stack |
| `/projects` | Filterable and searchable archive of all portfolio projects | PostgreSQL (`GET /api/projects`) |
| `/projects/[slug]` | Dynamic case study page with overview, purpose, contribution, features, decisions, verified challenges, improvements, and linked notes | PostgreSQL (`GET /api/projects/:slug`) |
| `/blog` | Personal journal articles with cover graphics, reading time, and topic tags | PostgreSQL (`GET /api/blogs`) |
| `/blog/[slug]` | Dynamic article reader with clean editorial typography | PostgreSQL (`GET /api/blogs/:slug`) |
| `/engineering-notes` | Journal/logbook of technical decisions and lessons linked to real projects | PostgreSQL (`GET /api/notes`) |
| `/video-resume` | Responsive 16:9 video resume route (hidden from navigation until `public/video/rajib-video-resume.mp4` is added) | Local asset check (`public/video/`) |
| `/contact` | Validated contact form saving messages to PostgreSQL + verified email (`mailto:`), GitHub, and LinkedIn links | PostgreSQL (`POST /api/contact`) |

---

## API Documentation

Base URL locally: `http://localhost:5000/api`

| Method | Endpoint | Description | Validation / Protection |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Verifies API uptime and PostgreSQL `SELECT 1` connectivity | — |
| `GET` | `/api/projects` | Lists projects ordered by `sortOrder` (`?featured=true\|false`, `?category=...`) | Zod query validation |
| `GET` | `/api/projects/:slug` | Fetches one project by slug with linked `engineeringNotes` (`404` if missing) | Zod slug param validation |
| `GET` | `/api/blogs` | Lists published blog posts with `topics` | — |
| `GET` | `/api/blogs/:slug` | Fetches one published blog post by slug (`404` if missing) | Zod slug param validation |
| `GET` | `/api/notes` | Lists published engineering notes ordered by `sortOrder` with linked project metadata | — |
| `POST` | `/api/contact` | Validates and stores a `ContactMessage` row in PostgreSQL (`201 Created`) | Zod body validation + `express-rate-limit` (`429` on excess requests) |

---

## Database Setup & Local Development

### Prerequisites
- Node.js `>= 20` (`v24.x` tested)
- PostgreSQL (local PostgreSQL or Neon PostgreSQL)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
```

Update `backend/.env` with your PostgreSQL connection strings (`DATABASE_URL` and `DIRECT_URL`), then run:

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

*(Note for Windows PowerShell behind IPv6-only DNS quirks: if `npm install` hits network timeouts against `registry.npmjs.org`, run `$env:NODE_OPTIONS="--dns-result-order=ipv4first"` before running `npm` commands.)*

### 2. Backend Verification Commands

```bash
cd backend
npm run typecheck
npm test
npm run build
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env.local
```

Ensure `frontend/.env.local` points to your running backend (`NEXT_PUBLIC_API_URL=http://localhost:5000/api`), then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### 4. Frontend Verification Commands

```bash
cd frontend
npm run typecheck
npm run lint
npm run build
```

---

## Production Deployment Guide (Neon + Render + Vercel)

### 1. Database — Neon PostgreSQL
1. Create a Neon project and database (e.g., `rajib_portfolio`).
2. Copy both connection strings from the Neon dashboard:
   - **Pooled connection string** (`-pooler` host with `?sslmode=verify-full`) → `DATABASE_URL`
   - **Direct (unpooled) connection string** (`?sslmode=verify-full`) → `DIRECT_URL`
3. Apply migrations and seed the Neon database once from `backend/` using your Neon credentials:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

### 2. Backend — Render
1. Connect your GitHub repository to Render (`render.yaml` is included at the repo root, or configure a Web Service manually with Root Directory `backend`).
2. Build Command: `npm ci --include=dev && npm run build`
3. Start Command: `npm start`
4. Health Check Path: `/api/health`
5. Environment Variables:
   - `NODE_ENV=production`
   - `DATABASE_URL=<Neon pooled URL>`
   - `DIRECT_URL=<Neon direct URL>`
   - `CORS_ORIGIN=https://<your-vercel-domain>.vercel.app`
   - `CONTACT_RATE_LIMIT_WINDOW_MS=900000`
   - `CONTACT_RATE_LIMIT_MAX=5`

### 3. Frontend — Vercel
1. Import the repository into Vercel with Root Directory set to `frontend` and Framework Preset `Next.js`.
2. Environment Variables:
   - `NEXT_PUBLIC_API_URL=https://<your-render-service>.onrender.com/api`
   - `NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>.vercel.app`
3. Redeploy after setting `CORS_ORIGIN` on Render so browser contact form requests succeed cleanly.

---

## Optional Local Media Upgrades

- **Developer Resume PDF:** When ready, add a software developer resume PDF at `frontend/public/resume/Rajib-Hossen-Resume.pdf` to activate direct **View Resume** and **Download Resume** buttons automatically.
- **Video Resume:** When ready, add a recorded MP4 file at `frontend/public/video/rajib-video-resume.mp4` to automatically re-enable the **Video CV** navigation link, sitemap entry, and `<video>` player.
