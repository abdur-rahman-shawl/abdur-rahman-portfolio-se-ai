# Portfolio Architecture Documentation

## Overview

This portfolio is a premium, motion-led Next.js App Router experience presenting Abdur Rahman's GenAI engineering work through a narrative homepage and static case-study pages.

## Core Goals

- Showcase engineering depth with strong visual direction
- Keep interactions cinematic but restrained and performant
- Maintain scalable architecture for adding projects/content quickly

## Tech Stack

- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Lenis for smooth-scroll behavior
- Three.js / React Three Fiber for optional hero fallback visuals

## Structure

- `app/layout.tsx`: global shell, fonts, metadata, smooth-scroll + nav
- `app/page.tsx`: homepage composition
- `app/projects/[slug]/page.tsx`: SSG case-study route with metadata
- `components/*`: section components and motion-aware UI
- `lib/site-content.ts`: typed single source of truth for all portfolio content
- `hooks/use-prefers-reduced-motion.ts`: accessibility motion guard

## Content Model

`lib/site-content.ts` provides:

- Profile data
- Core stats
- Experience entries
- Skill clusters
- Projects (home + detail route shared)
- Helper methods (`getProjectBySlug`, `getProjectSlugs`, `getAdjacentProjects`)

## Motion System

- GSAP timelines for reveal choreography and section pacing
- ScrollTrigger for scroll-coupled movement
- Lenis integration with lifecycle-safe cleanup
- Reduced-motion mode disables heavy transitions globally

## Performance Notes

- Case-study pages are statically generated with `generateStaticParams`
- Hero WebGL fallback is dynamically imported to avoid unnecessary initial JS weight
- Images use Next.js `Image` with `sizes` hints

## Accessibility Notes

- Semantic sections and heading hierarchy
- Keyboard reachable links/buttons
- Form labels and `aria-live` status messaging
- Reduced-motion preference respected

## Maintenance Workflow

1. Update content in `lib/site-content.ts`
2. Add project assets in `public/...`
3. Validate with `npm run lint && npm run build`
4. Review responsive behavior and motion pacing
