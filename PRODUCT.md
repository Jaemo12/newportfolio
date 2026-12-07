# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Hiring managers and recruiters** evaluating Amit Samant for a full-time engineering role. They skim work history, scan for shipped results, and want the resume (`public/resume.pdf`) and LinkedIn/GitHub within reach.
- **Freelance clients** (founders, small businesses, individuals) deciding whether to commission web, mobile, API, cloud, UI/UX, or digital-art work. They want to see what Amit offers, judge quality from past work, and start a conversation.

## Product Purpose

A single-page personal portfolio for Amit Samant (Dallas, Texas) that turns a visit into either a job conversation or a project inquiry. Success is a recruiter reaching out or downloading the resume, or a client sending a message through the contact form.

## Positioning

A software developer who also ships their own apps and makes art: network automation at AT&T by day; apps, games and drawing by night.

## Operating Context

- Visitors usually arrive from a resume, LinkedIn, GitHub, a job application, or a shared link, and often skim on a phone before a closer desktop read.
- Recruiters compare this against many other candidates' portfolios in one sitting.
- The contact form posts to `app/api/send-email/route.ts` (Nodemailer). The README says EmailJS; the code is the source of truth.
- Deployed on Vercel.

## Capabilities and Constraints

- Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS. Motion and 3D: Framer Motion, GSAP, Lenis smooth scroll, three.js / react-three-fiber, OGL, Lottie.
- One page of sections: loading screen → Hero → About (skills, education) → Work Experience → Projects → Art → Services → Socials → Contact → Footer.
- Section components live under `app/<section>/page.tsx` and are imported into `app/page.tsx`, so they also exist as stray routes.
- The home page waits on a fixed 3-second simulated loading screen before showing content.

## Brand Commitments

These must be kept by any redesign:

- **Anime and Lottie personality**: the Naruto, Pikachu, Spirited Away, anime-girl, and SpaceMan animations are part of who Amit is, not decoration to cut.
- **Art section** stays a first-class part of the site.
- **Services offering** stays: web development, mobile apps, APIs, cloud, custom digital art, UI/UX design.
- **Project origin stories**: each project opens with the real conversation that sparked it (a friend journaling, a movie-buff friend, a cousin learning to cook).
- Voice: first person, warm, curious. The bio mentions "roots in the Himalayas and wings that have taken me across continents."

## Evidence on Hand

Source of truth for facts: the resume (`public/resume.pdf`, Dec 2026).

- **Work**: AT&T, Software Developer (06/2025 to present); TIMIO, Software Developer (05/2024 to 05/2025); Cognizant, Software Developer (07/2020 to 05/2022).
- **Education**: Master's in Computer Science, Texas A&M University Corpus Christi (2022 to 2024); B.Tech in Computer Science, DIT University (2016 to 2020).
- **Case studies** with real screenshots in `public/work/`: JournAI, BeatLab, Neon Arena (public repo `Jaemo12/game1`), Job Radar, Ship or Slop. Most repos are private, so no source links for them.
- **Other projects**: Stock Scout, Orbital Salvage, Emberfall, Dual Horizon, PokéPack Ripper (public repo), distro, Wildwood Learning.
- **Artwork**: eight drawings in `public/art/gallery/`, picked from the artist's own gallery (`ArtImages/`), titled with their Instagram captions.
- **Not on hand**: testimonials, live demo URLs, pricing, press. Do not invent them.

## Product Principles

1. **Serve both readers fast.** A recruiter and a client should each find their next step (resume or message) without digging through the other's path.
2. **Proof over adjectives.** Lead with shipped work, real metrics, and real art, not self-description.
3. **Personality is the differentiator.** The anime, art, and origin stories are what make this portfolio memorable. Keep them.
4. **Spectacle must not block content.** Motion and 3D should support the work, not stand between a visitor and it.
