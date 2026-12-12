# Project memory

## Product intent & audience

- Personal portfolio for Saajid Riyaz P. (initials "SR"), an AI/engineering student positioning as "learning to engineer intelligent systems."
- Target audience: recruiters, developers, professors, collaborators.
- Honesty requirement: no fake jobs, stats, certificates, or links; missing items are placeholdered or labeled "coming soon," never invented.

## Brand personality & voice

- Sophisticated, futuristic, professional; distinctiveness over cookie-cutter templates.
- Personality statement: curiosity + engineering mindset ("Designed with curiosity. Built with intelligence." in footer).
- Honest self-representation: skills labeled Learning/Practicing/Experienced, no inflated percentages.

## Visual design & UX direction

- Premium tech aesthetic; animated neural-network hero with rotating role text.
- Framer Motion + CSS transitions; scroll-reveal animations; custom cursor (desktop only, must not block touch/accessibility).
- Reading-progress bar, back-to-top button, toast notifications.
- Gradient/glassy styling is a recurring motif (e.g., gradient monogram badges, highlighted stat callouts with icons).
- Accessibility: semantic HTML, keyboard navigation, reduced-motion support, accessible contrast.
- Responsive-first mobile design; no horizontal scroll.

## Decisions, constraints & rationale

- Built features: Ctrl+K command palette, terminal (type `help`), project search + category filters with case-study popups, personal dashboard.
- Centralized editable data in `src/data/` (profile.ts, projects, education, skills) so updates are data-only edits; components must gracefully handle both complete and incomplete data shapes.
- Education section: CGPA rendered as a highlighted stat (graduation-cap icon), certificates mapped as verified entries with check icons, BITM logo replaced by a styled monogram badge (avoids broken external image dependencies).
- Known data-shape gap: certificates stored as plain strings (title only), so the Certificates gallery lacks organization/date/credential ID — flagged to owner.
- Contact form: Formspree intended, form ID not yet configured.
- Missing personal data (email, LinkedIn, resume PDF, project repos) intentionally placeholdered.
- Typecheck + production build pass cleanly; icon map typing fixed across Skills/Contact/Footer.
- Security: no tokens/keys/credentials in frontend code; only secure references permitted.

## Open questions & assumptions

- Certificate entries need organization, date, and credential ID added to data to enrich the gallery.
- Resume PDF not yet uploaded; social links and project repo URLs pending from owner.
- GitHub Pages deployment (base path + Actions workflow) requested but not configured — natural next step.
- AI portfolio assistant: real API vs. labeled demo mode — demo mode assumed unless API is supplied.
- 3D (Three.js/R3F) optional; only add if performance stays strong.