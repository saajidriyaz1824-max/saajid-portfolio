# Project memory

## Product intent & audience

- Personal portfolio for Saajid Riyaz P. (initials "SR"), an AI/engineering student positioning as "learning to engineer intelligent systems."
- Target audience: recruiters, developers, professors, collaborators.
- Tone requirement: honest — no fake jobs, stats, certificates, or links; placeholders labeled "coming soon" instead.

## Brand personality & voice

- Sophisticated, futuristic, professional, memorable; distinctiveness prioritized over cookie-cutter templates.
- Personality statement: curiosity + engineering mindset ("Designed with curiosity. Built with intelligence." in footer).
- Honesty is a brand trait: skills labeled Learning/Practicing/Experienced, not inflated percentages.

## Visual design & UX direction

- Premium tech aesthetic; animated neural-network hero visual with rotating role text.
- Framer Motion + CSS transitions; scroll reveal animations; custom cursor (desktop only, must not block touch/accessibility).
- Reading-progress bar, back-to-top button, toast notifications.
- Accessibility: semantic HTML, keyboard navigation, reduced-motion support, accessible contrast.
- Responsive-first mobile design (not shrunk desktop); no horizontal scroll.

## Decisions, constraints & rationale

- Interactive features built: Ctrl+K command palette, terminal (type `help`), project search + category filters with case-study popups, personal dashboard, empty-state certificates.
- Centralized editable data in `src/data/` (profile.ts, projects, skills, etc.) so adding projects/certs is data-only edits.
- Contact form: Formspree intended for real delivery — form ID not yet configured.
- Missing personal data (email, LinkedIn, resume PDF, project repos) intentionally placeholdered, not invented.
- Typecheck + production build pass cleanly. Icon map typing fixed across Skills/Contact/Footer.
- Security: no tokens/keys in frontend code; only secure references permitted.

## Open questions & assumptions

- Resume PDF not yet uploaded; resume center needs a real file.
- Social links and project repo URLs pending from owner.
- GitHub Pages deployment (base path + Actions workflow) requested but not yet configured — natural next step.
- AI portfolio assistant: real AI API vs. labeled demo mode — demo mode assumed unless API is supplied.
- 3D (Three.js/R3F) optional; not yet used — only add if performance stays strong.