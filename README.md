# FreeTechCourses.com

Free, verified, project-based tech and AI courses. Built with Next.js (App Router) and TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (about 1,000 static pages)
npm start
```

## How it is organised

- `app/` — routes: `/`, `/courses`, `/courses/[id]`, `/courses/[id]/lessons/[n]`, `/blog`, `/blog/[id]`, `/paths`, `/verify`, `/about`, `/contact`, `/privacy`, `/terms`
- `components/` — header, footer, cards, catalog, quiz, plus `views/` (long static page content)
- `data/` — all content as JSON: `courses.json` (750 courses), `lessons/<id>.json` (lessons + quiz for the published courses), `articles.json`, `paths.json`, `ladders.json`, `icons.json` (SVG thumbnail icons), `meta.json`
- `lib/` — data helpers and browser-saved progress (`localStorage`)
- `app/globals.css` — the design system (colors, fonts, components) carried over from the original site
- `public/images/` — hero, blog and learning-path illustrations

## Design system

Navy `#12283f`, green `#0d7a54`, yellow accent `#f2b01e`; Source Serif 4 for headings and Public Sans for body text; light and dark themes (saved in `localStorage`). Course and article thumbnails are generated SVGs (`components/Thumb.tsx`): one flat icon per course on a navy card with a category-coloured bar, no faces and no text.

## Publishing

31 courses and 18 articles are published in full. The other 719 courses show their outline and project with lessons on hold (publishing is paused as of December 6, 2026). The flags live in `data/meta.json` and `data/courses.json` (`live`).

## Admin dashboard and Supabase

The admin lives at `/admin` and is protected by a login screen (Supabase Auth). Only users whose `profiles.role` is `admin` or `editor` get in.

1. Create a Supabase project, then copy the Project URL, the anon key and the service-role key into `.env.local` (see `.env.local.example`). Never commit `.env.local`; `NEXT_PUBLIC_*` values must be set before `npm run build`.
2. In the Supabase SQL editor, run `supabase/schema.sql`.
3. Load the content: `npm run db:seed`.
4. In Supabase, Authentication, Users, add your user. Then run the "make admin" query from `supabase/queries.sql` with your email.
5. Restart `npm run dev` and sign in at `/admin/login`.

Useful queries (counts, publishing queue, health checks) are in `supabase/queries.sql`. The public site still reads the JSON in `data/`; the admin is read-only for now.
