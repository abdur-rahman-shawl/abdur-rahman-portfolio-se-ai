# Next-Level Portfolio Rebuild Plan

Owner: Abdur Rahman + Codex  
Last Updated: 2026-03-17  
Execution Mode: Phased delivery with iterative plan updates after each completed phase.

## Objective
Transform the portfolio into a premium, production-grade GenAI engineer showcase with stronger visual identity, motion quality, architecture, accessibility, SEO, and maintainability.

## Phase Tracker
- [x] Phase 0: Foundation Hardening
- [x] Phase 1: Content + Data Architecture
- [x] Phase 2: Visual System + Global Layout
- [x] Phase 3: Homepage Storytelling Rebuild
- [x] Phase 4: Case Study Pages Rebuild
- [x] Phase 5: Contact/Trust/Conversion Layer
- [x] Phase 6: QA, Performance, Accessibility, SEO
- [x] Phase 7: Launch Readiness + Cleanup

## Detailed Phases

## Phase 0: Foundation Hardening
Status: `Completed`  
Goal: Stabilize codebase before visual expansion.

Tasks:
- [x] Fixed lint issues and removed unstable render-time randomness patterns.
- [x] Removed risky build bypass settings.
- [x] Normalized broken character artifacts in revised UI copy.
- [x] Added reduced-motion utility and baseline motion guardrails.
- [x] Hardened smooth-scroll lifecycle cleanup and global listener safety.

Done Check:
- [x] `npm run lint` passes.
- [x] Motion degrades cleanly for reduced-motion users.

## Phase 1: Content + Data Architecture
Status: `Completed`  
Goal: Centralize typed content for scalable storytelling.

Tasks:
- [x] Created typed content model for profile, stats, skills, experience, projects, and social links.
- [x] Consolidated home + detail project data into one source.
- [x] Added helper methods for project lookup, slugs, and adjacent navigation.
- [x] Replaced placeholder remote imagery with local assets/fallbacks.

Done Check:
- [x] Home and project detail routes read from a single typed data source.
- [x] No project metadata duplication across routes/components.

## Phase 2: Visual System + Global Layout
Status: `Completed`  
Goal: Establish coherent premium visual language.

Tasks:
- [x] Reworked typography system with premium serif/sans pairing.
- [x] Introduced design tokens in global CSS (color, surface, accent).
- [x] Rebuilt navbar and cursor interactions.
- [x] Reworked layout rhythm, containers, and spacing cadence.
- [x] Improved responsive behavior for mobile and desktop.

Done Check:
- [x] Consistent visual language across homepage and detail routes.
- [x] Improved readability and composition across breakpoints.

## Phase 3: Homepage Storytelling Rebuild
Status: `Completed`  
Goal: Deliver a refined narrative from hero to conversion.

Tasks:
- [x] Rebuilt hero composition, motion choreography, and CTA stack.
- [x] Redesigned About and Experience with editorial hierarchy.
- [x] Rebuilt Projects section with premium case-study card system.
- [x] Added GSAP reveal/parallax sequences with safe cleanup.
- [x] Improved trust/value continuity through section pacing.

Done Check:
- [x] Narrative flow is intentional and conversion-oriented.
- [x] Motion quality is polished and restrained.

## Phase 4: Case Study Pages Rebuild
Status: `Completed`  
Goal: Convert project pages into reusable premium case studies.

Tasks:
- [x] Migrated to static App Router case-study pages with `generateStaticParams`.
- [x] Added reusable case-study section template (challenge/approach/outcome/stack).
- [x] Improved project-to-project navigation and page structure.
- [x] Added metadata generation per project route.

Done Check:
- [x] Project detail pages are structured and scannable.
- [x] Route navigation is clean and performant.

## Phase 5: Contact/Trust/Conversion Layer
Status: `Completed`  
Goal: Make contact pathway actionable and credible.

Tasks:
- [x] Replaced non-functional form with working mailto submission flow.
- [x] Added social links and stronger conversion-oriented messaging.
- [x] Added status feedback and accessible form labeling.

Done Check:
- [x] Contact path is functional.
- [x] Trust and conversion signals are visible.

## Phase 6: QA, Performance, Accessibility, SEO
Status: `Completed`  
Goal: Harden production quality.

Tasks:
- [x] Completed lint and type-safe production build verification.
- [x] Added reduced-motion handling across global interactions.
- [x] Improved semantic structure and metadata handling.
- [x] Optimized hero fallback by lazy-loading heavy WebGL component.
- [x] Improved bundle profile.

Done Check:
- [x] `npm run lint` passes.
- [x] `npm run build` passes.
- [x] Home route first-load JS reduced substantially.

## Phase 7: Launch Readiness + Cleanup
Status: `Completed`  
Goal: Final polish and maintainability handoff.

Tasks:
- [x] Removed dead helper files and stale legacy patterns.
- [x] Finalized README and architecture documentation.
- [x] Added maintenance-friendly content architecture notes.
- [x] Cleaned dependency graph and regenerated lockfile.

Done Check:
- [x] Codebase is launch-ready and easier to maintain.

## Execution Log
- 2026-03-17: Plan created after full baseline audit.
- 2026-03-17: Phase 0 completed (foundation hardening + lint stability).
- 2026-03-17: Phase 1 completed (typed content architecture consolidation).
- 2026-03-17: Phase 2 completed (global visual system and layout rebuild).
- 2026-03-17: Phase 3 completed (homepage redesign and motion pass).
- 2026-03-17: Phase 4 completed (App Router static case-study pages).
- 2026-03-17: Phase 5 completed (functional contact + trust layer).
- 2026-03-17: Phase 6 completed (lint/build verification + performance pass).
- 2026-03-17: Phase 7 completed (cleanup, docs updates, lockfile refresh).
