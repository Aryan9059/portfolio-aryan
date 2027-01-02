# Project rules

Portfolio of Aryan Srivastava. It shares its stack, layout, type and motion with the Phi Apps website, in fire colours.

## Fast and smooth
- Static HTML with Astro. No UI framework and no animation library, only Lenis for the mouse wheel.
- Budgets for the home page on mobile: first load under 300 KB, JavaScript under 20 KB gzipped.
- Animate `transform` and `opacity`. The hero button may animate `clip-path`.
- Scroll-driven animations need longhands (`animation-name`, `animation-timeline`…). The CSS minifier breaks the shorthand.
- Everything is readable without JavaScript and with `prefers-reduced-motion`.

## Look
- Black pages, warm grey cards (`--card`), one font (Host Grotesk), Material Symbols Rounded at weight 200.
- Fire: `--glow`, `--flame`, `--ember`, and `--fire` with the `grain` class for large surfaces. Use it for one or two surfaces per page.
- Text on `--fire` is black and stays on its light side.
- Hero: the headline over one living fire with a face (`fire.ts`). No phones, screenshots or project art there. The fire stops once the hero is covered, and a still drawing replaces it without WebGL or with reduced motion.
- Screenshots are 1080 x 2400, the same shape as `Phone.astro`. Show phones whole, not cut by their panel.
- The mouse pointer is the flame too (`public/cursor*.svg`, with PNG copies). It is a normal CSS cursor, so it never lags.
- The cute flame (`Flame.astro`) is the logo. `public/favicon.svg` is the same drawing, so change both.

## The flame is a character
- It has six moods (`src/flame.ts`). With `alive` its eyes follow the pointer and a poke makes it jump (`spirit.ts`).
- Where it lives: the hero, behind every project logo (`Buddy.astro`), at the top of the project pages, in the skills panel and on the 404 page. Not in the experience section or the footer.
- Hero: a click pokes the fire, five quick ones make it duck and come back bigger, and after 20 seconds alone it falls asleep (`fire.ts`).
- Skills: a clicked skill flies into the flame, which is full after eight (`feed.ts`). The skill always stays readable in its place. What the flame says is in `src/data/site.ts`.
- `mood` and `twins` in `projects.ts` set a project's flame.
- It never covers text or gets in the way of a link. No sound. With reduced motion only its face and the colours change.
- Every page ends on the flames (`Blaze.astro`).

## Content
- Everything lives in `src/data/`. A new project is an entry in `projects.ts` and a logo in `src/assets/logos/<id>`.
- A project with a `page` in `projects.ts` lives on this website: its card opens it, and it has no description page. The timetable (`/timetable/`) is the only one. Its classes, rooms and teachers are in `src/data/timetable.ts`. Each subject a student takes has its own dark fire colour (`--tone` in `timetable.astro`), and only the class that is on now is bright.
- Cards show real screenshots or none at all, never drawn stand-ins. Only Phi Launcher has them now (`ProjectCard.astro`).
- No downloads, revenue or CGPA in the About section.
- Plain language, no invented numbers. Check facts against the project itself.

- The navigation is only on the home page. The project pages and the timetable have a back button instead.

## Between pages
- Every link to another page of this website plays the same fire (`Wildfire.astro`, `wildfire.ts`): flames shoot up, the screen is charred, the flames die down on the new page. A project card adds its logo and name.
- New tabs, reduced motion and visitors without JavaScript get normal links.
- `/projects/`, `/projects/<id>/` and `/timetable/` are public addresses. Don't change them.

## Hosting
- Vercel, set up in `vercel.json`. The address comes from `VERCEL_PROJECT_PRODUCTION_URL`.
