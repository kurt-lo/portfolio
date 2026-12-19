# Design

## Context

The site is a single-page React 18 app built with Vite and styled with Tailwind plus DaisyUI. It is deployed on Vercel. See proposal.md for motivation.

Current state, from reading the code:
- `App.jsx` renders Navbar, Hero, About, Projects, Skills, Footer, plus a framer-motion scroll progress bar.
- Every project card is hand-written JSX in `ProjectCard.jsx` (about 230 lines). Contact links are duplicated in `Hero.jsx` and `Footer.jsx`.
- Skills come from `utils/skills.js` as 26 `devicon-*` class strings, which is the only devicon usage. The CDN stylesheet is loaded in `index.html`.
- The theme toggle is a DaisyUI `theme-controller` checkbox switching to "autumn". The dark theme is "night".
- The resume PDF is imported from `src/assets/cv/Russel_Kurt_Nolasco.pdf`, so Vite serves it with a hashed name.
- `index.html` contains the GTM and gtag snippets, which must not change.
- The brief's content rules (approved facts only, excluded technologies, no internal names) apply to everything written into the data file.

Where the owner's answers differ from the brief, the answers win: near-black instead of dark navy, a three-way theme switch, and the sidebar layout.

## Goals / Non-Goals

**Goals:**
- All copy lives in one data file, so updating the site never means editing a component.
- The built page ships no placeholder or TODO text and no dead links.
- The layout works with keyboard only, at 360px, and without JavaScript for Experience.

**Non-Goals:**
- No router, no backend, no CMS, no framework migration.
- No change to GTM or gtag.
- No copying of content, wording, numbers, or stack items from the reference site (bryllim.com). Only its structure and feel are referenced.

## Decisions

**1. A single data file, `src/data/profile.js`.**
It exports the profile (name, title, tagline, links, hero image path, about, stats, experience, featured project, more projects, skills, contact). Components only render it.
Unconfirmed items are `null` in the data, with a `// TODO(owner): ...` comment next to each. Components render an element only when its value is present.
That gives the "no TODO text on the page" guarantee by construction. A build-time check in the tasks greps `dist/` for "TODO" as a second guard.
Alternative: JSON plus a loader. Rejected, since comments are needed for the TODOs and there is no other consumer.

**2. Drop DaisyUI and use CSS variables for theming.**
Colors are defined as CSS variables under `:root` (light) and `.dark` / `[data-theme=dark]` (dark). Tailwind reads them through `theme.extend.colors`.
DaisyUI ships about 30 themes and prebuilt components, and the new design (hairlines, chips, a sidebar) uses few of them. A small token set is easier to check for contrast.
Alternative: keep DaisyUI with a custom theme. Rejected, since it keeps the bundle and the `glass` and `card` look that the redesign is moving away from.

**3. Theme switch with a pre-paint script.**
A three-way switch (system, light, dark) stores its choice in `localStorage` and sets a class on `<html>`. "System" follows `prefers-color-scheme` and updates live.
A tiny inline script in `<head>` applies the stored theme before first paint, which avoids a flash of the wrong theme. It is added after the existing GTM and gtag snippets and does not touch them.
Colors:
- Dark: background `#0a0a0a`, body grey, headings white, teal accent `#2dd4bf`. That is about 12:1 on `#0a0a0a`, so it clears AA.
- Light: background near-white, accent `#0f766e` (about 5.5:1 on white).
These values are checked with a contrast tool during implementation and adjusted if needed.

**4. Experience rows use native `<details>` and `<summary>`.**
This gives keyboard operation (Enter and Space), correct semantics, and the no-JavaScript behavior for free. In the server-rendered or no-JS case, the bullets are in the DOM and visible.
Alternative: an ARIA disclosure built with `useState`. Rejected, since it needs more code to get the same accessibility and has no no-JS fallback.
The OOCL Software Engineer row has the `open` attribute by default.
The default marker is replaced with a styled chevron so the row layout (year, role, company) stays consistent.

**5. Sidebar on desktop, top bar below 1024px, with a scrollspy.**
- A fixed sidebar from `lg` up, with name, nav, theme switch, and email at the bottom.
- Below `lg`, a sticky top bar with a menu button toggling a nav panel. The panel closes on selection or Escape.
- The active nav item comes from an `IntersectionObserver` on the sections. It uses no scroll listener.
- Content sits in one column with a narrow reading width and offsets `scroll-margin-top` for the top bar.
Alternative: keep the floating pill navbar. Rejected by the owner's design direction.

**6. Remove framer-motion.**
The progress bar is dropped and the entrance animations are decorative. A short CSS fade-in under `@media (prefers-reduced-motion: no-preference)` replaces them, and reduced-motion users get none.
This removes a dependency and satisfies the reduced-motion requirement without extra JavaScript.
`react-icons` stays only if social icons are used. Otherwise it is dropped too, since links are text links.

**7. Hero visual.**
An "RN" initials badge is built in CSS. The profile data has `heroImage: null`. When it is set, a round `<img>` with alt text replaces the badge.

**8. Contact copy button.**
It uses `navigator.clipboard.writeText` and falls back to selecting the text in a hidden input when the clipboard API is unavailable. A visible "Copied" state is announced through an `aria-live` region.

**9. Resume.**
The existing PDF at `src/assets/cv/Russel_Kurt_Nolasco.pdf` stays exactly where it is, and "View resume" keeps linking to it. The owner replaces the file's contents on their own, so this change does not touch, rename, or delete it.

**10. Assets cleanup.**
The GIF and the images for removed projects (BookSwift, Blogr, Navigation, Cars API, React YouTube) are deleted. Images for the four kept projects stay.

## Risks / Trade-offs

- **Brief conflict on bullet length** → Section 5 says bullets are 25 words or fewer, but section 6 says to reuse the approved bullets as written, and at least one of them is longer. The spec resolves this in favor of "as written". Any new bullet follows the 25-word limit.
- **Accent contrast** → Teal on a near-black and a light background must both pass AA. Mitigation: use two different teal values and verify them with a contrast check before finishing.
- **Dropping DaisyUI is a large restyle** → Every component is rewritten anyway, so the extra cost is small. Mitigation: the data file keeps the content stable while the styling changes.
- **Resume PDF may be outdated at launch** → The owner updates it separately. Mitigation: keep the same path and filename so a replacement needs no code change.
- **Unsupplied content** → The ContainerTrack demo link and the hero photo do not exist yet, so they are absent from the page. The data file and `tasks.md` track them. Everything else the owner confirmed is rendered.
- **Excluded technologies leaking in** → TypeScript, AWS, Kubernetes, microservices, and PostgreSQL can leak in through project stack icons. The kept projects were checked: none of them uses these technologies. A grep over `src/` and `dist/` guards against regressions.

## Open Questions

- Is the portfolio repo's exact name needed anywhere? It is not used in the site and can be answered later.
