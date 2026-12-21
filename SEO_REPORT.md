# f0undr Technical SEO & Architecture Report

- **Canonical Origin:** `https://www.f0undrteam.site/`
- **XML Sitemap:** `https://www.f0undrteam.site/sitemap.xml`
- **HTML Sitemap:** `https://www.f0undrteam.site/sitemap`
- **Robots:** `https://www.f0undrteam.site/robots.txt`
- **AI Manifest:** `https://www.f0undrteam.site/llms.txt` & `https://www.f0undrteam.site/llms-full.txt`

---

## 1. TOOLS_USED (GitHub Repositories Integration)

All nine repositories exist locally in `D:\Huzaifa All Data\Maain  of f0undr\all github repos` and/or as installed Antigravity MCP servers & skills:

1. **agency-agents** (`all github repos/agency-agents`): Used as the architectural blueprint for the multi-agent workforce roster in `src/components/AgentRoster.tsx` and featured on `/architecture`.
2. **codebase-memory-mcp** (Connected MCP server `codebase-memory` + `all github repos/codebase-memory-mcp`): Executed `index_repository` on `Main Web` (indexed 567 nodes, 1,461 edges) to map components, routes, and dependencies before refactoring; featured on `/architecture`.
3. **graphify** (Installed skill `graphify` + `all github repos/graphify`): Used as the knowledge-graph synthesis pattern reflected in `src/components/ArchitectureGraph.tsx` and featured on `/architecture`.
4. **open-seo** (Installed skills `seo-audit` / `seo-report` + `all github repos/open-seo`): Used to guide the 10-point technical SEO, metadata, canonical, sitemap, and sitelink-readiness audit; featured on `/architecture`.
5. **hallmark** (Installed skill `hallmark` + `all github repos/hallmark`): Used for token-based layout discipline (`overflow-x: clip`, `:root` tokens, zero fabricated claims); featured on `/architecture`.
6. **public-apis** (`all github repos/public-apis`): Referenced as the API integration directory pattern and featured on `/architecture`.
7. **rea** (Connected MCP server `rea` + `all github repos/rea`): Used for security/release-exposure checklist awareness (`FirewallGuard`, zero-tracker compliance) and featured on `/architecture`.
8. **appflowy** (`all github repos/appflowy`): Used for structured project documentation organization and featured on `/architecture`.
9. **voicestudio** (Installed skill `voicestudio` + `all github repos/voicestudio`): Featured on `/architecture` as part of f0undr's audio/voice tooling stack (no synthetic voice generation was required for this web build).

---

## 2. Pages, Titles & Meta Descriptions

| Route | Final `<title>` | Final `<meta name="description">` |
|---|---|---|
| `/` | `f0undr \| Bespoke Software, AI Agents, 3D WebGL & Games Studio` | `Custom Software, Autonomous AI Agents, Next.js Web Platforms, Desktop & Mobile Apps, 2D/3D Games, and Commercial Creative Media by f0undr Agency. Directed by Muhammad Huzaifa Zahid.` |
| `/capabilities` | `Capabilities & Engineering Services \| f0undr` | `Full-stack custom apps, autonomous AI agents, 2D/3D game development, 4K commercial ads, and REA security audits.` |
| `/work` | `Selected Works & Case Studies \| f0undr` | `Commercial video ads, FMCG key visual poster campaigns, 4K motion cuts, and deep-tech production portfolio by f0undr.` |
| `/work/record-wall` | `Record Wall: Interactive Living-Room Vinyl Shelf — Case Study \| f0undr` | `Built by f0undr: a single-file interactive living-room wall with a 44-spine pull-out vinyl shelf, 12 illustrated album covers, procedural plain sleeves, and Web Audio API vinyl synthesis.` |
| `/work/woofle` | `Woofle: Travelling 3D Dog Treats Experience — Case Study \| f0undr` | `Built by f0undr: a four-section Three.js 0.160.0 landing page featuring puffed 3D doypack pouches, an intro video stamp, a pinned flipping showcase, an ingredient storm, and a 3-pack builder.` |
| `/work/client-ai-apk` | `ai.apk — Custom Android AI Application — Case Study \| f0undr` | `Client Name: Private Client. Delivered a custom-built Android AI assistant package (ai.apk) tailored to client specifications for a $200 project commission.` |
| `/architecture` | `Architecture & Open Ecosystems \| f0undr` | `Explore f0undr open-source building blocks: agency-agents, codebase-memory-mcp, graphify, open-seo, hallmark, public-apis, rea, appflowy, and voicestudio.` |
| `/team` | `Leadership & Core Team \| f0undr` | `Meet the f0undr leadership team led by Founder Muhammad Huzaifa Zahid alongside CFO Rai Abdul Rehman, COO Rao Muhammad Ammar Asim, and CTO Ayyan Malik.` |
| `/contact` | `Direct Contact & Order Portal \| f0undr` | `Commission your next software, game, AI, or creative campaign via the f0undr Order Portal, WhatsApp, Discord, or direct phone call.` |
| `/order` | `Order Portal — Commission Custom Software & Media \| f0undr` | `Configure deliverables, calculate timeline, and launch your bespoke engineering or media project on order.f0undrteam.site.` |
| `/sitemap` | `HTML Sitemap & Directory \| f0undr` | `Complete HTML sitemap of f0undr pages, live platform subdomains, Selected Works case studies, capabilities, team, and legal compliance pages.` |
| `/privacy` | `Privacy Policy & Data Protection \| f0undr` | `f0undr Agency Privacy Policy covering GDPR and CCPA compliance, strict data minimization, zero ad tracking pixels, and immediate data deletion rights.` |
| `/terms` | `Terms of Service & Engagement Standards \| f0undr` | `f0undr Agency Terms of Service: 100% client intellectual property transfer, documented Statements of Work, transparent pricing, and zero hidden fees.` |
| `/refund` | `Refund Policy & Milestone Terms \| f0undr` | `f0undr Agency milestone-based refund policy, cancellation procedures, unspent deposit protection, and verifiable deliverable sign-off guarantees.` |
| `/cookie-policy` | `Cookie Policy & Essential Storage \| f0undr` | `Learn how f0undr uses strictly necessary client-side storage for consent preferences with zero third-party advertising trackers.` |

---

## 3. Structured Data (JSON-LD) Schemas Added

- `WebSite` (`https://www.f0undrteam.site/#website`)
- `Organization` (`https://www.f0undrteam.site/#organization`) with `founder`, `employee` (6 team members), `contactPoint`, `knowsAbout`, and `sameAs` (`order`, `ai`, `store`, `shareideas`, Instagram, Facebook, GitHub)
- `SiteNavigationElement` (`ItemList` of 8 core destinations & subdomains)
- `ProfessionalService` (`https://www.f0undrteam.site/#service`)
- `WebPage` + `BreadcrumbList` on `/architecture` and `/team`

---

## 4. 10-Point Technical SEO Checklist

1. **Titles & Meta:** Done — Unique `<title>` (`%s | f0undr`, homepage starts with `f0undr`) and meta descriptions on every route; single `<h1>` per page.
2. **Canonical:** Done — `https://www.f0undrteam.site/` is canonical across `layout.tsx`, `sitemap.ts`, `robots.ts`, and all subpages; apex `f0undrteam.site` 308-redirects to `www` in `next.config.mjs`.
3. **Open Graph + Twitter Cards:** Done — Complete `openGraph` and `twitter` metadata with `1200×630` `/og-image.png` on every page.
4. **Structured Data (JSON-LD):** Done — Valid `Organization`, `WebSite`, `SiteNavigationElement`, `ProfessionalService`, `WebPage`, and `BreadcrumbList` with zero fake reviews/ratings.
5. **Sitelinks Readiness:** Done — Dedicated crawlable pages (`/capabilities`, `/work`, `/architecture`, `/team`, `/contact`, `/order`, `/sitemap`), clear header/dropdown/footer links, and an HTML sitemap at `/sitemap`.
6. **sitemap.xml & robots.txt:** Done — Dynamic `src/app/sitemap.ts` and `src/app/robots.ts` pointing to `https://www.f0undrteam.site/sitemap.xml`, allowing all search and AI crawlers, disallowing `/api/`.
7. **Favicon Set:** Done — `favicon.ico`, `icon.png` (512×512), `apple-touch-icon.png` (180×180), `icon.svg`, and `site.webmanifest` all linked in `<head>`.
8. **Performance & Core Web Vitals:** Done — Relative chunk loading, lazy-loaded below-the-fold images, Server Component SSR for core text sections.
9. **Accessibility & Basics:** Done — `lang="en"`, descriptive `alt` attributes, semantic landmarks, responsive mobile/tablet layout, custom `not-found.tsx` linking back to homepage and main sections.
10. **Indexing Hygiene:** Done — Zero `noindex` tags on public pages, zero duplicate titles/descriptions, internal links standardized to `https://www.f0undrteam.site`.

---

## 5. Manual Steps Required After Deployment

1. **Vercel:** Confirm `www.f0undrteam.site` is the Primary Domain and `f0undrteam.site` redirects `308` to `www.f0undrteam.site`, then deploy the latest `main` commit.
2. **Google Search Console:** Open the `https://www.f0undrteam.site` property, submit `https://www.f0undrteam.site/sitemap.xml`, and run **URL Inspection → Request Indexing** for `/`, `/capabilities`, `/work`, `/architecture`, `/team`, and `/contact`.
