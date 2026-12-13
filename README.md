<div align="center">

# SMART — Portfolio Site

**System Administration · Infrastructure · Cloud Engineering**

[![SMART Portfolio product cover](assets/readme/cover.svg)](https://www.smart-th.com)

[Live Portfolio](https://www.smart-th.com) · [Projects](https://www.smart-th.com/projects) · [Certifications](https://www.smart-th.com/certifications) · [Technical Docs](https://doc.smart-th.com)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-Content-3ecf8e?logo=supabase)

</div>

## Overview

A public engineering portfolio presenting Somkid Sodsai's infrastructure operations experience, technical skills, certifications, engineering projects, and technical documentation. The current profile describes 2+ years of enterprise data center experience managing 250+ virtual machines, 50+ physical servers, enterprise storage (HPE 3PAR, NetApp, FC SAN), and backup systems. The December 2026 redesign introduces a dark editorial homepage and dedicated project detail pages; portfolio content is backed by Supabase and maintained through a separate admin application.

## Features

- Homepage with professional experience, skills, featured projects, and earned certifications.
- Project catalog and detail pages for completed and in-progress projects, with GitHub-flavored Markdown rendering.
- Certification gallery and externally verifiable Credly skill badges.
- Clear separation of production experience from cloud and modern infrastructure learning.
- Updated [downloadable résumé](https://www.smart-th.com/resume.pdf) with public-safe information; responsive navigation and contact form.
- SEO metadata, sitemap, robots configuration, and error/loading states.

<!-- readme-gallery:start -->
## Product screenshots

Captured from the public site by the repository screenshot workflow. Open the links to see the current pages.

### Homepage

[![Homepage](assets/readme/screenshots/home.png)](https://www.smart-th.com)

### Project catalog

[![Project catalog](assets/readme/screenshots/projects.png)](https://www.smart-th.com/projects)

### Certifications

[![Certifications](assets/readme/screenshots/certifications.png)](https://www.smart-th.com/certifications)

<!-- readme-gallery:end -->

## Tech stack

| Layer | Technology |
| --- | --- |
| Web | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4.1, Framer Motion, Lucide React |
| Content | Supabase, React Markdown, remark-gfm |
| Quality | ESLint 9, TypeScript, Vitest |

## Local development

Use Node.js 22 LTS and npm.

```bash
git clone https://github.com/somkid-s5/portfolio-site.git
cd portfolio-site
npm ci
```

Set the Supabase URL and anonymous key in `.env.local`. The server checks `SUPABASE_URL` and `SUPABASE_ANON_KEY` first and accepts the `NEXT_PUBLIC_SUPABASE_*` variables shown below as a fallback. A production build requires both values.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Keep private credentials on the server and never commit environment files.

```bash
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm run lint
npm run typecheck
npm run test -- --run
npm run build
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Public routes, contact API, metadata and sitemap |
| `src/components/sections/` | Homepage sections |
| `src/lib/` | Profile data, content utilities and Supabase clients |
| `public/work/` | Project cover assets |
| `public/certs/` | Certification images |

## Related repositories

- [Portfolio Admin](https://github.com/somkid-s5/portfolio-admin) — content management.
- [Portfolio Docs](https://github.com/somkid-s5/portfolio-doc) — engineering documentation and sanitized runbooks.

## Author

Somkid Sodsai · [GitHub](https://github.com/somkid-s5) · [Portfolio](https://www.smart-th.com)
