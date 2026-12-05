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

A public engineering portfolio presenting Somkid Sodsai's infrastructure operations experience, technical skills, certifications, engineering projects, and technical documentation. The current profile describes 2+ years of enterprise data center experience, 250+ virtual workloads across VMware, Oracle Solaris and legacy Hyper-V, and 50+ physical servers. The December 2026 redesign introduces a dark editorial homepage and dedicated project detail pages; portfolio content is backed by Supabase and maintained through a separate admin application.

## Features

- Redesigned homepage with professional profile, experience, skills, and flagship project highlights.
- Dedicated project catalog and slug-based detail pages with Markdown and GitHub-flavored Markdown rendering.
- Certification gallery and externally verifiable Credly skill badges.
- Clear separation of production experience from cloud and modern infrastructure learning.
- Updated [downloadable résumé](https://www.smart-th.com/resume.pdf) with public-safe information; responsive navigation and contact form.
- SEO metadata, sitemap, robots configuration, and error/loading states.

## Product preview

The cover uses the portrait region of an existing homepage capture with current profile metrics from `src/lib/profileData.ts`. It is editorial artwork, not a new full-page screenshot. The previous full homepage capture contains superseded metrics and is not displayed here. Explore the current live views below.

| View | Explore |
| --- | --- |
| Homepage and career | [Live homepage](https://www.smart-th.com) |
| Project showcase and detail pages | [Project catalog](https://www.smart-th.com/projects) |
| Certifications and badges | [Certifications](https://www.smart-th.com/certifications) |
| Runbooks and engineering documentation | [Knowledge Hub](https://doc.smart-th.com) |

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

Configure `.env.local` with the project's public Supabase connection values:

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

<!-- readme-gallery:start -->
## Live website screenshots

Captured from the public website by the repository screenshot workflow.

### Homepage

![Homepage](assets/readme/screenshots/home.png)

### Project catalog

![Project catalog](assets/readme/screenshots/projects.png)

### Certifications

![Certifications](assets/readme/screenshots/certifications.png)

<!-- readme-gallery:end -->
