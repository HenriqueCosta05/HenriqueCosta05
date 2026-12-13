# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, all confirmed by the owner:

- Recruiters and engineering managers. They arrive from LinkedIn or a job posting and decide in a few minutes whether to start a conversation.
- Freelance clients. They look for someone to build a website or a system and compare portfolios.
- Other developers. They arrive from articles or open source projects and want to see the technical decisions.

## Product Purpose

Personal portfolio of Henrique Costa, a front-end and mobile software engineer. The site presents experience, education, projects and articles, and offers a CV download. Success means a visitor sees how the owner thinks and decides, and is also led to contact the owner. The owner gives both goals equal weight.

## Positioning

"Thinks in systems before reaching for a framework." The site shows the decisions behind the code, through project write-ups with challenges and through articles, and not only a list of technologies.

## Operating Context

Next.js 15 and React 19 app with content in Sanity (projects, experience, education, articles). The site ships in three languages: `pt-BR` (default), `en-US` and `es-ES`, selected by a language switch in the navbar. Visitors read it on desktop and on phones. The site is deployed on Vercel at https://henriquebenedictocosta.vercel.app/.

## Capabilities and Constraints

- Sections on the home page: hero with CV download, experience, education, projects with filter tabs (all, website, web app, mobile, desktop, API, CLI), articles.
- Detail pages for projects (`/project/[id]`) and articles (`/article/[id]`).
- All content comes from Sanity. Layout cannot hard-code copy, and a project without an image must still look finished.
- Every layout must hold texts of different lengths in the three languages.
- Lists render as bullet points: experience and project cards take one bullet per item.
- Undecided: dark mode (none exists today).

## Brand Commitments

- The navy gradient (`#1e40af` to `#1e3a8a` to `#000000`) is the brand color. `DESIGN.md` records it, and the PWA `theme_color` is `#1e40af`.
- The logo is the text mark `<Henrique Costa />`.
- Typeface: Plus Jakarta Sans.
- The purple and coral CSS variables in `globals.css` are stale and are not part of the brand.

## Evidence on Hand

- `public/profile_image.jpg`, the owner's photo.
- `public/CV - Henrique Costa.pdf`, the CV.
- `public/projects/` holds 3 project images. Other project images live in Sanity, and 10 projects have none.
- 18 projects, 3 experiences, 1 education entry and 2 articles in the Sanity `production` dataset.
- There are no client testimonials and no metrics beyond those in the experience text. Do not invent any.

## Product Principles

- Show decisions, not only tools: each project states its challenges and limits.
- State limits plainly. A project in progress says so, and a gap is named, not hidden.
- Equal weight for proof and contact: a visitor can always reach the CV and the contact links.
- One visual identity across the home page, project pages and article pages, built on the navy gradient.
- Content first: the layout adapts to Sanity content and does not depend on perfect assets.

## Accessibility & Inclusion

Three languages are required. The `DESIGN.md` brand notes list accessibility as a hero message, so keep keyboard access, visible focus and readable contrast. No formal standard is recorded; confirm one before claiming conformance.
