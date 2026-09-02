# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, hiring managers, internship reviewers, grad lab PIs, and university evaluators — anyone assessing Mohamed on a business/professional level. They arrive to answer "who is this person and what can they build?" quickly, then decide to contact, shortlist, or follow.

Secondary: collaborators and peers (engineers, researchers, creatives) discovering work via GitHub, blog, or social links.

All visitors are scanning under low attention — the site must prove capability in seconds, then reward deeper exploration.

## Product Purpose

Show everyone who Mohamed Sheref is and what he's capable of — at the intersection of Systems & Biomedical Engineering, AI/ML, and creative code. The portfolio turns scattered links (GitHub, papers, demos) into a single coherent story: a 19-year-old SBME undergrad at Cairo University who ships real AI, medical imaging, and creative-code projects.

Success = a visitor leaves with a clear memory ("SBME × AI × creative — ships end-to-end") and a next action (email, GitHub follow, live demo click).

## Positioning

Deliberately intersectional: not "AI engineer only" or "biomed only" but the connective tissue between them. Three pillars held together:

- Biomedical Engineering — signal processing, medical imaging (MPR viewer, MEDSEG, ECG/noise work)
- AI / Research — PPO/MDP supply-chain RL, ML foundations, tool-use with real models
- Creative Code — generative visuals, glitch art, mind-map blog, game/interactive demos

A neighboring generic portfolio cannot truthfully copy the combination of live SBME coursework + shipped medical viewers + RL research + creative artifacts in one place.

## Operating Context

- Single-page static site (HTML/CSS/vanilla JS, images/, CNAME) deployed to GitHub Pages at sheref.dev. No framework, no build step required.
- Sections: Hero (avatar, greeting, CTAs) → About (bio, interests, stack) → Projects (6 cards, modal detail) → Journey timeline (experience + education) → Contact → Footer.
- Particle canvas background, scroll-reveal, project modal, typed greeting — light JS enhancements, not framework-dependent.
- Contact channels: email, GitHub, LinkedIn, blog, Discord, itch.io. Resume via Google Drive link.

## Capabilities and Constraints

Confirmed facts — do not invent beyond these; CV and GitHub are the sources of truth:

- Name: Mohamed Sheref (MhmdSheref), 19, Systems & Biomedical Engineering, Cairo University — Expected 2028. GPA 3.6/4.0 (do NOT show last-term GPA).
- 6 projects are real and must stay factual; links must not be fabricated:
  - Notiva — AI study platform (Next.js, Supabase, Gemini) — live + GitHub
  - StockOut / Supply Chain Commander — MDP + PPO RL research + game — TCCD 2nd place
  - SBME-MPR — NIfTI/DICOM viewer (PyQt5, PyVista, TensorFlow)
  - Personal Blog & Mind-Map — force-graph interactive
  - MEDSEG — medical segmentation comparison
  - Pixel Sorter — glitch art tool
- Timeline entries are factual (IEEE EMBS AI Vice Head, DEPI React, DECI, Innospace Academy, AWS ML foundations).
- Domain: sheref.dev (CNAME present). Do not break deployment.
- Tech: static HTML/CSS/JS. Performance-sensitive; particle canvas should remain lightweight.
- Explicitly undecided / open for change: visual design, palette, typography, layout, spacing, motion, copy voice, section order, and any styling — user wants to "un-slopify" away from generic AI-template feel.
- Must not fabricate: testimonials, clients, pricing, benchmarks, press, or metrics not in CV/GitHub. Omit section rather than invent.

## Brand Commitments

- Name: Mohamed Sheref / handle MhmdSheref. Domain sheref.dev.
- Current voice: confident, friendly, slightly playful ("// hey there…", "Hi, I exist ✌️") — credible without corporate stiffness. Open to evolving the voice as part of un-slopifying, but keep it human and direct.
- No locked logo, palette, or type system — all visual choices are open for replacement.
- Preserve real social/profile links; do not restyle them into fake claims.

## Evidence on Hand

- Real projects with live demos and GitHub repos (see Capabilities).
- CV (Google Drive resume link in hero) and GitHub (github.com/MhmdSheref) are the canonical sources of truth — prefer them over any inferred fact.
- Images in images/ (profile.jpg, project screenshots) — placeholders may be replaced with better assets but do not invent project claims.
- No testimonials, case studies, or press to display — absence must be respected, not filled with synthetic quotes.

## Product Principles

1. Proof over polish — show working demos, repos, and real outcomes before decorative polish.
2. Intersection as strength — hold the three pillars together with clear information hierarchy so breadth reads as T-shaped, not scattered.
3. Un-slopify — every visual and copy choice must feel hand-made and opinionated, not a generic AI template; if it could be any portfolio, it's not done.
4. Scan then dive — first 10 seconds convey the story; the rest rewards curiosity (timeline, modal details, blog graph).
5. Truthfulness — CV and GitHub outrank memory; omit rather than embellish.

## Accessibility & Inclusion

- No product-specific accessibility mandate stated; follow standard web a11y (keyboard nav, focus, contrast, alt text, reduced-motion respect) as baseline for a public portfolio.
