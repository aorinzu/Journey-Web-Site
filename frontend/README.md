# The Journey Blog

A custom React + TypeScript blog for a Computer Science final project. No CMS, website builder, or backend is required.

## Frontend architecture

Open `The Journey Blog/frontend/` as the project folder. It contains the entire Vite app, including the package manifest, pnpm lockfile, Make configuration, public assets, and tests. The outer repository keeps only Git and Make integration files.

| Folder                     | Responsibility                                           |
| -------------------------- | -------------------------------------------------------- |
| `frontend/src/assets/`     | Design assets bundled by Vite                            |
| `frontend/src/components/` | Shared UI and focused page sections                      |
| `frontend/src/data/`       | Chapter text, author details, and photo metadata         |
| `frontend/src/pages/`      | Journey, chapter, About, and Contact views               |
| `frontend/src/store/`      | Hash navigation and its title, scroll, and focus effects |
| `frontend/src/styles/`     | Foundation, Journey, content, and responsive styles      |
| `frontend/src/types/`      | Shared TypeScript types                                  |
| `frontend/src/utils/`      | Routing, chapter queries, and display helpers            |
| `frontend/public/`         | Journal photos and the favicon                           |
| `frontend/tests/`          | Regression tests for routes, filters, and photos         |

From `frontend/`, run `pnpm install --frozen-lockfile`, `pnpm test`, or `pnpm build`. The build writes to `frontend/dist/`. Run `pnpm exec tsc --noEmit` from `frontend/` to check types.

## Ilagay ang sarili mong kuwento

1. Buksan ang `frontend/src/data/journal.ts`. Sa `student`, puwedeng i-update ang name, bio, public contact email, at Facebook at GitHub handles. Lalabas ang mga ito sa About at Contact.
2. Sa `entries`, may **8 chapters** na: isang post bawat year level, tatlong OJT posts, at isang final reflection. Palitan ang `title` at `summary` kung gusto mo. Sa bawat `section(...)`, idagdag ang mismong kuwento bilang ikatlong argument. Pwedeng gumamit ng backticks at mag-iwan ng blank line sa pagitan ng paragraphs.
3. Nasa `frontend/public/photos/` ang sariling photos na ginagamit sa blog. Kung papalitan ang profile picture sa homepage at About page, ilagay ang bagong photo sa folder na iyon at i-update ang `heroPhoto`.

```ts
sections: [
  section('Finding my footing', 'Which subjects introduced you to Computer Science?', `I first learned about programming in ...`),
],
```

## Bago i-submit

- Kumpletuhin ang walong posts. Sa bawat year-level post, isama ang subjects, projects, challenges, at lessons learned. I-check ang About, Contact, navigation, at photos sa desktop at mobile.
- I-push ang project sa GitHub. I-import ang GitHub repository sa **Vercel** o **Netlify** gamit ang Vite preset. Piliin ang `frontend` bilang root/base directory, `pnpm build` bilang build command, at `dist` bilang output folder.
- I-submit ang **live Vercel/Netlify URL** at ang **GitHub repository link**, hindi ang Figma Make preview link.
