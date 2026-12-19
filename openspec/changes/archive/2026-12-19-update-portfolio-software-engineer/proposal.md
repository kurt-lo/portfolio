# Proposal

## Why

The portfolio still presents the owner as an "aspiring web developer" from their fresh-graduate days. They are now a Software Engineer with 2+ years of production experience at OOCL, and the site shows none of it: no work experience, nine student-level projects with equal weight, 26 unlabeled skill icons, and an outdated resume PDF. Recruiters see only student work. The site needs to match the current resume.

## What Changes

- Reposition the hero, About text, and page metadata around "Software Engineer", with the approved tagline. Remove all "aspiring" and student wording.
- Add an **Experience** section (OOCL and Spiralytics) using only the approved bullets, as expandable rows.
- Restructure **Projects**: ContainerTrack (ITA Bootcamp Capstone, Best Capstone Award) as one featured case study. Keep Instant Mern Noodles, Zoomy, Queueing Management System, and Future Vault as compact "More projects" cards. Remove Blogr, Navigation, Cars API, BookSwift, and the React YouTube clone.
- Replace the flat 26-icon skills grid with four labeled groups of text chips containing only approved technologies.
- Add a stat strip under the hero using approved numbers only.
- Redesign the layout: a fixed left sidebar on desktop (top bar with menu button under 1024px), a near-black default theme with a teal accent, monospace labels, and numbered section labels. Replace the pill navbar.
- Add a three-way theme switch (system, light, dark) with a defined light theme.
- Replace the "boy on a chair" GIF with an "RN" initials badge. The image path lives in the data file so a photo can replace it later.
- Remove the scroll progress bar.
- Add a Contact section with a copy-to-clipboard email button, LinkedIn, and GitHub. There is no contact form.
- Relabel the resume CTA "View resume". The resume PDF file itself is left as is; the owner updates it separately.
- Move all content into a single data file (`src/data/profile.js`). Items the owner has not supplied (the ContainerTrack demo link and the hero photo) stay as `null` with TODO comments in the data file and in `tasks.md`, and are never rendered on the page. The ContainerTrack repo link (github.com/kurt-lo/capstone-group4) and team of five are confirmed.
- Update the page title and meta description, and remove the devicon CDN link once nothing uses it.
- Keep the existing GTM and gtag snippets unchanged.

Where the owner's answers differ from the brief, the answers win: near-black instead of dark navy, the sidebar layout, a three-way theme switch, and the initials badge.

## Capabilities

### New Capabilities
- `portfolio-content`: What the site says about the owner. Covers professional positioning, experience, featured and supporting projects, skills, resume download, contact details, and the rules that approved content must follow (approved facts and numbers only, excluded technologies, no placeholder text).
- `portfolio-layout`: How the site is structured and presented. Covers the sidebar and top-bar navigation, section order, expandable experience rows, theming and the theme switch, and accessibility.
- `site-quality`: Technical qualities of the built site. Covers responsive behavior from 360px up, a clean production build, page metadata, and the preserved GTM tag.

### Modified Capabilities
<!-- None. The project has no existing specs. -->

## Impact

- **Code:** `src/App.jsx` and every file in `src/components/` are rewritten or replaced. New `src/data/profile.js`. `src/utils/skills.js` is removed.
- **Assets:** the resume PDF is untouched. Images for the removed projects are deleted. The giphy GIF is removed.
- **Config:** the `index.html` title, meta description, and devicon link change, and the GTM and gtag snippets stay. `tailwind.config.js` gets a custom dark and light theme and a teal accent. DaisyUI may be dropped if the new design no longer needs it.
- **Dependencies:** `framer-motion` and `react-icons` are kept only if still used.
- **Deployment:** Vercel hosting is unchanged.
- **Out of scope:** no backend, CMS, blog, contact form, framework migration, or analytics changes.
