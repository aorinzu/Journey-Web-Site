# The Journey Blog

The Journey Blog is a responsive scrapbook of my college experiences as a Computer Science student at AISAT College Dasmariñas. It covers the people I met, the projects I worked on, and what I learned during my IT support internship at DLSMHSI.

**Live website:** [myjourneywebsiteblog.netlify.app](https://myjourneywebsiteblog.netlify.app/)

## Features

- Eight chapters covering my four college years, three OJT experiences, and a final reflection
- Chapter filters for College Years, OJT, and Reflection
- A photo gallery in the Final Reflection chapter
- An animated scuba cat on the About page that visitors can pause or play
- A Contact page with a Copy email button and links to Facebook and the GitHub repository
- A responsive layout for desktop and mobile

## Tech Stack

React, TypeScript, Vite, and Tailwind CSS. The live site is hosted on Netlify.

## Frontend Structure

The application lives in `frontend/`. The paths below are relative to that folder.

| Folder | Responsibility |
| --- | --- |
| `src/assets/` | Design assets bundled by Vite |
| `src/components/` | Shared UI and page components |
| `src/data/` | Chapter content, author details, and photo metadata |
| `src/pages/` | Journey, chapter, About, and Contact views |
| `src/store/` | Hash navigation and page title, scroll, and focus behavior |
| `src/styles/` | Shared, page-specific, and responsive styles |
| `src/types/` | Shared TypeScript types |
| `src/utils/` | Route parsing, chapter filtering, and display helpers |
| `public/` | Journal photos and favicon |
| `tests/` | Regression tests for routing, filters, and gallery data |

## Run Locally

With Node.js 22 and pnpm installed, run these commands from the repository root:

```bash
cd frontend
pnpm install --frozen-lockfile
pnpm dev
```

## Build and Verify

From `frontend/`, run:

```bash
pnpm test
pnpm exec tsc --noEmit
pnpm build
```

The production build is generated in `frontend/dist/`.

## Where to Edit Blog Content

- `src/data/journal.ts` — Author details, chapter text, and photo captions.
- `public/photos/` — Profile portrait and chapter photos.
