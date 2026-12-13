# GolfJA

A golf booking landing page for Jamaica, built with Next.js (App Router) and TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Needs Node 20.9 or newer.

## Where things live

| Path | What it holds |
| --- | --- |
| `lib/content.ts` | All page copy, courses, stats, reviews and contact details. Edit text here, not in components. |
| `components/` | One component per section, in page order: `Nav`, `Hero`, `HowItWorks`, `CourseCarousel`, `About`, `Sessions`, `BookCourses`, `Shop`, `Reviews`, `Footer`. |
| `components/Logo.tsx` | GolfJA wordmark as an inline SVG. It takes its colour from CSS `color`. |
| `app/globals.css` | Styles, grouped by section in the same order. Colours are CSS variables at the top. |
| `assets/img/` | Images, imported statically so `next/image` sizes them and adds blur placeholders. |
| `app/icon.svg` | Favicon. |

Fonts (Urbanist and Inter Tight) are self-hosted through `@fontsource`, so the build needs no network access to Google Fonts.

## Motion

Animations use [Motion](https://motion.dev) (`motion/react`). The shared pieces are in `components/motion.tsx`:

- `FadeUp` lifts content in when it scrolls into view.
- `Stagger` and `Item` make children enter one after another. `kind` sets how each one enters: `up`, `pop`, `left`, `wipe` or `circle`.
- `Words` splits a heading into words that rise out of a mask.
- `Parallax` moves content against the scroll.

The hero has its own load sequence in `components/Hero.tsx`: the background settles, the headline rises, then the chips, copy and dashboard cards slide in, and the satisfaction gauge draws itself. The global easing and duration are set in `MotionProvider`. `reducedMotion="user"` turns movement off for visitors who ask their system to reduce motion.

## Before launch

- **Photos.** Every image was cut from the design mockup at low resolution. Replace them with full-size originals, and give each course in `courses` its own photography. The current pictures are stand-ins, not photos of those courses.
- **Placeholders.** These are marked `PLACEHOLDER` in `lib/content.ts`:
  - the contact details;
  - the sample player in the hero;
  - the stats in About;
  - the five reviews, which come from the template.
  Replace them with real ones.
- **Course facts.** Check with each club that it is open and taking bookings before you list it.
- **Newsletter.** The form only validates the address. Connect it to your mailing-list provider in `components/Footer.tsx`, at the `TODO`.
- **Links.** Footer links for Privacy Policy, Terms, Membership and Blog point to `#` until those pages exist.
