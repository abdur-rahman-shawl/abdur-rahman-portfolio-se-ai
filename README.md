# Abdur Rahman Portfolio

Premium portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP motion, and curated case-study storytelling for GenAI product engineering work.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Lenis smooth scrolling

## Run Locally

1. Install dependencies:
   `npm install`
2. Start development server:
   `npm run dev`
3. Build for production:
   `npm run build`
4. Run production server:
   `npm run start`

## Content Architecture

Portfolio content is centralized in:

- `lib/site-content.ts`

This file controls profile info, stats, experience, skills, project metadata, and case-study content.

## Routes

- `/` - Story-led homepage (hero, about, capability, projects, contact)
- `/projects/[slug]` - Static case-study pages generated from typed project data

## Quality Guardrails

- Linting: `npm run lint`
- Type-safe static route generation for project pages
- Reduced-motion handling for accessibility
- Production build verified
