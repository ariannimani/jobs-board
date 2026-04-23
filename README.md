# JobBoard

A production-quality, SSR-enabled global job board built with Nuxt 4, Vue 3, and TypeScript. Designed as a portfolio artifact demonstrating senior-level front-end engineering: SSR/ISR rendering strategy, Core Web Vitals optimization, accessibility, i18n, type safety, testing, and CI.

Inspired by platforms like JobLeads that serve remote job seekers across 40+ countries.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Nuxt 4.4, Vue 3.5, TypeScript (strict) |
| State | Pinia |
| Styling | Tailwind CSS v4 (Vite plugin) + CSS custom properties |
| Icons | @nuxt/icon (Heroicons) |
| Images | @nuxt/image |
| Fonts | @nuxt/fonts |
| SEO | @nuxtjs/seo (sitemap, robots, og-image, schema-org) |
| i18n | @nuxtjs/i18n (EN, DE, ES) |
| Dark Mode | @nuxtjs/color-mode (zero FOUC) |
| Validation | Zod (shared client + server schemas) |
| Payments | Stripe Elements (test mode) |
| Testing | Vitest (unit), Playwright (E2E), axe-core (a11y) |
| Performance | web-vitals, Lighthouse CI |
| CI/CD | GitLab CI |

## Architecture Decision Log

### Rendering Strategy (per route)

| Route | Strategy | Rationale |
|-------|----------|-----------|
| `/` | SSR | Fresh featured jobs on every request for homepage SEO |
| `/:locale/jobs` | ISR (`swr: 600`) | 10-min stale-while-revalidate balances freshness + server load |
| `/:locale/jobs/:slug` | ISR (`swr: 3600`) | Job content rarely changes; 1-hour revalidation is fine |
| `/:locale/post-job` | SPA (`ssr: false`) | Form-only page, no SEO value, avoids SSR overhead |
| `/checkout/**` | SPA | User-specific payment flow, no crawl value |

### BFF Pattern

Server API routes (`server/api/jobs/`) act as a Backend-For-Frontend layer. Even though data comes from a JSON file, the BFF pattern means:
- Filtering, pagination, and sorting happen server-side
- Query params are validated with Zod before touching data
- Swapping the data source (e.g., to Postgres) requires changes only in `server/utils/jobs-repo.ts`

### State Management

Pinia is installed but filter state lives in the `useJobFilters` composable with URL query sync — this means filters are shareable, crawler-safe, and survive page reloads without Pinia. Pinia is available for future features (e.g., saved jobs, user auth state).

### i18n Approach

- `strategy: 'prefix'` — all routes are locale-prefixed (`/en/jobs`, `/de/jobs`, `/es/jobs`)
- Lazy-loaded locale files for each language
- `detectBrowserLanguage` with cookie persistence
- `hreflang` alternate tags generated automatically by `@nuxtjs/i18n`
- Date and currency formatting use `Intl` API with locale-aware formatting

### Dark Mode SSR

`@nuxtjs/color-mode` injects an inline `<script>` that reads the stored preference and sets a CSS class before first paint — no FOUC. Design tokens are CSS custom properties that switch values under `.dark`.

### Markdown Rendering

Job descriptions use `marked` for parsing and `DOMPurify` for sanitization (client-side only — server trusts seed data). The `@tailwindcss/typography` `prose` classes style the rendered HTML.

## Run Locally

```bash
# Clone and install
git clone <repo-url>
cd nuxt-app
npm install

# Set up environment (optional — Stripe checkout requires keys)
cp .env.example .env
# Edit .env with your Stripe test keys

# Development
npm run dev

# Build + preview
npm run build
npm run preview

# Tests
npm run test          # Unit tests (Vitest)
npm run test:e2e      # E2E tests (Playwright, requires build first)

# Linting & type checking
npm run lint
npm run typecheck

# Lighthouse CI
npm run lighthouse    # Requires build first
```

## Trade-offs & Scoping Decisions

- **No database** — Jobs are seed data in `server/data/jobs.json`. The BFF layer (`jobs-repo.ts`) is structured so that replacing JSON with a database query is a one-file change.
- **No user auth** — The post-job form collects data but doesn't persist it. Stripe checkout creates a PaymentIntent but the job isn't saved. Documented intent: this is a front-end portfolio piece, not a full SaaS.
- **No real Stripe processing** — Uses test mode keys. The checkout flow is fully functional with test cards (`4242 4242 4242 4242`).
- **Limited markdown descriptions** — Seed data has template descriptions. In production, descriptions would come from employer input with proper sanitization.

## What I'd Do Next at Scale

- **Database**: PostgreSQL via Prisma or Drizzle ORM
- **Search**: Algolia or Meilisearch for fast full-text search with typo tolerance
- **Caching**: Redis for API response caching, session store
- **Auth**: Nuxt Auth module with OAuth (Google, GitHub) + email/password
- **Employer dashboard**: Job management, analytics, applicant tracking
- **Rate limiting**: Upstash Redis-based rate limiting on API routes
- **Image CDN**: Cloudinary or imgix for company logos with automatic optimization
- **Monitoring**: Sentry for error tracking, real web-vitals analytics sink (Vercel Analytics, custom)
- **Deployment**: Vercel or Cloudflare Pages with edge SSR
- **Content moderation**: AI-based job description review before publishing
