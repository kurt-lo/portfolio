# Tasks

## 1. Baseline and audit

- [x] 1.1 Run `npm install`, `npm run build`, and `npm run dev`, and verify the current site builds and loads (records the baseline).
- [x] 1.2 List every `devicon-` usage and every import of `framer-motion`, `react-icons`, and `daisyui` with a search, and record the results in the PR notes. Verify devicon appears only in `src/utils/skills.js`, `src/components/Skills.jsx`, and `index.html`.
- [x] 1.3 Save a copy of the GTM and gtag block from `index.html` for comparison later, and verify it is byte-identical after the change in 8.4.

## 2. Content data file

- [x] 2.1 Create `src/data/profile.js` with the approved profile, links, tagline, About text, education line, and stats. Verify the text matches the brief section 6 word for word.
- [x] 2.2 Add the Experience data (OOCL Software Engineer, OOCL Programmer, Spiralytics) with the approved bullets as written, and verify no internal system name, team size, or unapproved number appears.
- [x] 2.3 Add the ContainerTrack featured project with its two bullets, stack tags, team of five, and Code link https://github.com/kurt-lo/capstone-group4 (no demo), and the four "More projects" entries with their existing Code, Live, and Demo links. Verify each kept URL matches the old `ProjectCard.jsx`.
- [x] 2.4 Add the four skill groups as text chips. Verify with `grep -riE "typescript|aws|kubernetes|microservice|postgres" src/` that nothing matches.
- [x] 2.5 Set the values still missing to `null` with `// TODO(owner)` comments: the ContainerTrack demo link and the hero photo path. Verify each has a TODO comment and no TODO string is exported to a component as text.

## 3. Theme and base styles

- [x] 3.1 Remove DaisyUI from `tailwind.config.js` and `package.json`, and define light and dark color tokens (CSS variables) with the teal accent. Verify `npm run build` passes.
- [x] 3.2 Check contrast for body text, headings, and teal on `#0a0a0a` and on the light background, and verify every pair is at least 4.5:1 (7:1 is not required).
- [x] 3.3 Add the monospace and sans-serif font stacks, hairline border styles, visible focus rings, and the reduced-motion-safe fade-in. Verify focus rings show when tabbing.
- [x] 3.4 Add the pre-paint theme script after the existing snippets in `index.html`, and build the three-way theme switch (system, light, dark) with `localStorage`. Verify the choice survives a reload and "system" follows the OS setting.

## 4. Layout shell and navigation

- [x] 4.1 Build the desktop sidebar (name, nav, theme switch, email at the bottom) and the single content column. Verify at 1280px that the sidebar stays fixed while content scrolls.
- [x] 4.2 Build the top bar with a menu button below 1024px, closing on selection and on Escape. Verify at 360px that the menu opens, every item scrolls to its section, and there is no horizontal scroll.
- [x] 4.3 Add the scrollspy with `IntersectionObserver`. Verify the current section's nav item is highlighted while scrolling.
- [x] 4.4 Build the numbered monospace section label component (for example "01 — about"). Verify labels read in section order.
- [x] 4.5 Delete the scroll progress bar from `App.jsx`, remove `framer-motion` if nothing else uses it, and replace the old Navbar, Section, and Footer. Verify the build passes and no progress bar shows.

## 5. Sections

- [x] 5.1 Build the Hero: name, "Software Engineer", tagline, "View resume" and "Contact" buttons, text links, and the "RN" badge that switches to a photo when the data path is set. Verify the badge renders, and temporarily setting a path shows the photo with alt text.
- [x] 5.2 Build the four-item stat strip. Verify it shows exactly the approved four items and the vertical dividers on wide screens.
- [x] 5.3 Build About with the paragraph and education line. Verify no "aspiring" text remains anywhere (`grep -ri aspiring src index.html`).
- [x] 5.4 Build Experience with native `<details>` rows (year, role, company), the OOCL Software Engineer row open by default. Verify click, tap, and Enter all toggle a row, and that every row shows its bullets with JavaScript disabled.
- [x] 5.5 Build Projects: the featured ContainerTrack card with the award badge, and four compact "More projects" cards. Verify link buttons render only for URLs that exist, so ContainerTrack shows none until supplied.
- [x] 5.6 Build Skills as four labelled groups of text chips. Verify no chip is icon-only.
- [x] 5.7 Build Contact ("Get in touch") with the email, copy button and "Copied" confirmation, LinkedIn, and GitHub. Verify the copy works and the confirmation shows, that "Muntinlupa City" is shown, and that no "open to roles" line renders.

## 6. Resume and assets

- [x] 6.1 Leave `src/assets/cv/Russel_Kurt_Nolasco.pdf` untouched and point "View resume" at it. Verify the button opens or downloads that file and `git status` shows it unchanged.
- [x] 6.2 Delete the giphy GIF and the images for BookSwift, Blogr, Navigation, Cars API, and React YouTube. Verify with a search that no remaining code imports them.

## 7. Cleanup and metadata

- [x] 7.1 Delete `src/utils/skills.js`, `ProjectCard.jsx`, `Card.jsx`, and any other component no longer used, and drop unused dependencies. Verify `npm run lint` and `npm run build` pass.
- [x] 7.2 Re-run the devicon search from 1.2. When no `devicon-` class remains in `src/`, remove the devicon `<link>` from `index.html`. Verify the page shows no missing icon.
- [x] 7.3 Update the page title and meta description to mention "Software Engineer", and add Open Graph title and description tags. Verify them in the built `dist/index.html`.

## 8. Final verification

- [x] 8.1 Run `npm run build`. Verify it succeeds with no errors, then search `dist/` for "TODO" and for placeholder URLs and verify there are none.
- [x] 8.2 Search the built output for TypeScript, AWS, Kubernetes, microservices, and PostgreSQL (case-insensitive). Verify there are no matches.
- [x] 8.3 View `npm run preview` at 360px and 1280px in both themes. Verify no horizontal scroll, no overlapping text, the sidebar and top bar behave as specified, and Tab reaches every control.
- [x] 8.4 Compare the GTM and gtag block in `dist/index.html` with the copy from 1.3 and verify it is identical.
- [x] 8.5 Check `prefers-reduced-motion` in browser dev tools and verify no animation plays.
- [ ] 8.6 Deploy through Vercel and verify the live URL shows the new site and the resume link works.

## Open items for the owner (not tracked)

- ContainerTrack demo link: none exists, so no demo button is shown.
- Hero photo: the "RN" badge is used until a photo path is set in the data file.

Decided and excluded: the 30,000-record pagination project, Databricks results, and any time-saved figure stay out.
