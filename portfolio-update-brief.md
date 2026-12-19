# Change: Update portfolio from fresh-graduate site to Software Engineer site

Source of truth for this change. Use it as input to `/opsx:propose` (or `openspec new change update-portfolio-software-engineer`), then split into proposal, specs, design, and tasks.

---

## 1. Context

**Owner:** Russel Kurt G. Nolasco, Software Engineer at OOCL (Philippines) Inc. (Programmer from Aug 2024, Software Engineer from Aug 2026). BS Information Technology, NU Laguna (2024).

**Live site:** https://portfolio-pi-lime.vercel.app/ (hosted on Vercel; repo is under github.com/kurt-lo, exact repo name to be confirmed).

**Current state (audited from the live site):**
- Single page. Nav: Home, About, Projects, Skills. Dark navy theme with a theme toggle.
- Hero: "Hello, I'm Russel Kurt Nolasco." with the tagline "An aspiring web developer. Dedicated to continuous learning growing in the tech field." and an illustration of a boy on a chair.
- "FIND OUT MORE" button links to an old PDF resume at `/assets/Russel_Kurt_Nolasco-*.pdf` (outdated).
- About: web-development-student wording (HTML, CSS, JavaScript foundation).
- Projects: nine student/personal projects, each with Code/Live/Demo links: Instant Mern Noodles, Zoomy, React YouTube Clone, BookSwift, Blogr (Frontend Mentor challenge), Future Vault, Queueing Management System (NU Laguna), Navigation (landing page), Cars API.
- Skills: a grid of 26 items (not readable from the page text; audit in code).
- Footer: "Contact me, below!" with GitHub, LinkedIn, and email links.
- Google Tag Manager is installed (GTM-NWMKLZ32). Build output uses hashed `/assets/` paths, which suggests a Vite build. Confirm the framework from the repo.

## 2. Why

The site presents an "aspiring web developer". The owner is now a Software Engineer with 2+ years of production experience, and the site shows none of it. Recruiters see only student projects.

## 3. Goal

Reposition the site as a Software Engineer portfolio that leads with professional work, keeps the best personal projects as supporting evidence, and stays consistent with the current resume.

## 4. Non-goals

- No backend, CMS, blog, or login.
- No new framework migration unless the existing stack blocks the changes.
- No analytics changes beyond keeping the existing GTM tag.

## 5. Hard content rules (apply to every task)

1. **Use only the facts in section 6.** Never invent employers, technologies, numbers, or outcomes. If a fact is missing, leave a clearly marked TODO and list it under open questions.
2. **Never mention or imply:** TypeScript, AWS, Kubernetes, microservices, PostgreSQL.
3. **No made-up metrics.** Do not use "5 hours saved" or any time-saved figure. The only approved numbers are: 125 North American sales users, nine cities, 2–3 minutes, three email sources (two new), hundreds to tens of thousands of emails per job, team of five, four competing teams, about 5 clients.
4. **Public-safe wording.** Do not use internal OOCL system names (such as internal tool or form codes). Use generic terms: "case process", "partner system", "call analytics tool", "sales form".
5. **The 30,000-record pagination work is a personal project**, never part of OOCL work. Do not show it unless the owner supplies its repo and details.
6. **No first-person pronouns in bullets, no buzzwords.** Use exact spellings: JavaScript, CI/CD, Spring Boot, PySpark, Dynamics 365, RabbitMQ, Apache Kafka.
7. **Bullets:** strong action verb, what was done, technology, result at the end, 25 words or fewer.
8. **Skills list:** keep only technologies that appear in section 6 or in a project that remains on the site. Remove the rest after auditing the existing 26 skill icons.

## 6. Approved content

### Hero
- Greeting: "Hello, I'm"
- Name: "Russel Kurt Nolasco."
- Title: "Software Engineer"
- Tagline: "Building Java (Spring Boot) services, Databricks/PySpark data pipelines, and Dynamics 365 integrations."
- Primary button: "View resume" (links to the new PDF, see tasks).
- Secondary button: "Contact".
- Social links: GitHub (github.com/kurt-lo), LinkedIn (linkedin.com/in/kurtlo), email (kurtlonolasco@gmail.com).

### About
> Software Engineer with 2+ years of experience building Java (Spring Boot) services, Databricks/PySpark pipelines, and Dynamics 365 integrations. Joined OOCL as a Programmer in August 2024 and was promoted to Software Engineer in August 2026. Graduated with a BS in Information Technology from NU Laguna in 2024.

Note: do not claim "promoted in under two years". August 2024 to August 2026 is two years.

### Experience (new section, placed before Projects)

**OOCL (Philippines) Inc.**, Manila, Philippines. Aug 2024 – Present
- Software Engineer, Aug 2026 – Present
- Programmer, Aug 2024 – Jul 2026

Bullets (reuse as written):
- Built from scratch and deployed an Outlook add-in (Office.js, Spring Boot, MSAL) linking emails to Dynamics 365 records for 125 North American sales users
- Refactored and redesigned the case process into Dynamics 365 in a Spring Boot (Java) service (Hibernate/JPA); maintain opportunity publishing via RabbitMQ
- Plan, design, and implement Databricks jobs consolidating three email sources (two new) into silver and gold layers for email, activity party, and attachment data
- Develop and optimize Python ETL jobs (PySpark) loading email, contact, and activity data into Dynamics 365; deployed with Docker and Azure DevOps CI/CD
- Handle hundreds to tens of thousands of emails per job; recovered missed email-attachment data in production after a Databricks misconfiguration
- Automate Dynamics 365 sales processes with JavaScript, Power Automate, and Power Apps (sales form for nine cities in 2–3 minutes); maintain a call analytics tool with toxic-word detection via GitLab CI/CD

**Spiralytics Inc.**, Jan 2024 – May 2024. Full Stack Web Development Intern
- Customized WordPress/WooCommerce sites for about 5 clients; set up Google Tag Manager conversion tracking for SEO
  (TODO: owner to confirm "about 5")

### Featured project: ContainerTrack (ITA Bootcamp Capstone), Aug 2025 – Sep 2025
- Co-developed a cargo movement tracking web application in a team of five; won Best Capstone Award among four competing teams
- Built Spring Boot REST APIs (JPA, MySQL, JWT, Kafka) and a React dashboard with PDF export; wrote JUnit tests for container service, controller, and repository
- Stack tags: Spring Boot, Kafka, MySQL, React, Vite, JUnit
- TODO: team size (Git shows six authors, resume says five), repo link, live or demo link.

### Other projects (supporting evidence)
Default: keep the 3–4 strongest from the existing nine, shown below ContainerTrack under a "More projects" heading. Candidates: Instant Mern Noodles (full-stack e-commerce), Zoomy (video conferencing), Queueing Management System (NU Laguna campus), Future Vault (desktop app that predicts student enrollment from historical data). Move or remove Blogr, Navigation, Cars API, BookSwift, and the YouTube clone (tutorial or challenge style). Preserve existing Code/Live/Demo links for any project that stays.

### Skills (grouped, replaces the flat 26-icon grid)
- **Languages and frameworks:** Java, Python, JavaScript (ES6), SQL, Spring Boot, Spring Security, Hibernate, JPA, React, Vite, Node.js, Office.js, MSAL, JUnit, pandas, PySpark
- **Data and messaging:** Databricks, Delta Lake, ETL, MySQL, MongoDB, RabbitMQ, Apache Kafka, REST API
- **Platform and DevOps:** Dynamics 365, Power Apps, Power Automate, SharePoint, Docker, Azure DevOps, GitLab, CI/CD, Git, Agile
- **Training:** React – The Complete Guide (Udemy); OOCL Cybersecurity, AI, and Leadership training (official titles pending)

### Contact footer
Heading: "Get in touch". Links: email, LinkedIn, GitHub. Optional line: "Open to software engineering, full-stack, backend, data/integration, and AI-related developer roles in the Philippines (remote, hybrid, or onsite)." Show only if the owner confirms. Location line pending (city unknown).

## 7. Requirements (OpenSpec format)

### Requirement: Professional positioning
The site SHALL present the owner as a Software Engineer and SHALL NOT use "aspiring" or student-oriented wording in the hero, about text, or page title.

#### Scenario: Visitor opens the home page
- **WHEN** a visitor loads the home page
- **THEN** the hero shows the name and the title "Software Engineer"
- **AND** no text contains "aspiring web developer"

### Requirement: Work experience section
The site SHALL include an Experience section, placed before Projects, listing OOCL and Spiralytics roles with the approved bullets from section 6.

#### Scenario: Visitor reads experience
- **WHEN** a visitor scrolls to Experience
- **THEN** OOCL appears first, with both titles and date ranges, followed by Spiralytics
- **AND** every bullet matches approved content and uses no internal system names

### Requirement: Featured project
The site SHALL feature ContainerTrack above all other projects, with description, stack tags, and the Best Capstone Award result.

#### Scenario: Visitor views projects
- **WHEN** a visitor opens the Projects section
- **THEN** ContainerTrack is displayed first and visually emphasized
- **AND** older projects appear under a secondary heading

### Requirement: Current resume download
The site SHALL link to a PDF of the current resume and SHALL NOT serve the outdated resume PDF.

#### Scenario: Visitor downloads resume
- **WHEN** a visitor clicks "View resume"
- **THEN** the current resume PDF opens or downloads
- **AND** the old `/assets/Russel_Kurt_Nolasco-*.pdf` is removed from the repo

### Requirement: Accurate skills
The Skills section SHALL show only technologies the owner has confirmed, grouped by category, and SHALL NOT include TypeScript, AWS, Kubernetes, microservices, or PostgreSQL.

#### Scenario: Skills audit
- **WHEN** the existing skills grid is audited
- **THEN** every item not in section 6 or in a remaining project is removed
- **AND** a grep for the excluded technologies in site content returns no matches

### Requirement: Navigation and contact
The navigation SHALL include Home, About, Experience, Projects, Skills, and Contact, and SHALL scroll to each section. GitHub, LinkedIn, and email links SHALL work.

#### Scenario: Visitor uses navigation
- **WHEN** a visitor clicks a nav item
- **THEN** the page scrolls to that section
- **AND** on a phone-width screen the nav remains usable

### Requirement: Responsive, themed, and fast
The site SHALL work from 360px to desktop width, keep the existing theme toggle, keep the GTM tag, and keep a clean production build.

#### Scenario: Build and layout check
- **WHEN** the project is built and viewed at 360px and 1280px widths
- **THEN** the build succeeds without errors
- **AND** there is no horizontal scroll and no overlapping text

### Requirement: Metadata
The site SHALL set the page title, description, and social preview text to reflect a Software Engineer portfolio instead of the current "Kurtlo" title.

#### Scenario: Link preview
- **WHEN** the URL is shared or indexed
- **THEN** the title and description mention "Software Engineer"

## 8. Design notes (suggested, not mandatory)

- Keep the dark navy look as the default since the theme toggle already exists. Make the layout cleaner and more engineer-oriented: a timeline for Experience, cards for projects, grouped chips for skills.
- Replace the "boy on a chair" illustration with a simple professional treatment (initials, a clean photo, or no image). Owner decides.
- Keep all content in a single data file (for example `src/data/profile.js`) so updates do not require touching components.
- Keep accessibility basics: alt text, color contrast, keyboard-visible focus.

## 9. Tasks

1. Confirm the repo name, framework, and package manager; install and run locally.
2. Audit current content (skills grid, about text, project list) and list what will be removed.
3. Create the data file with the approved content from section 6.
4. Update hero, About, nav, and footer.
5. Build the Experience section.
6. Restructure Projects: ContainerTrack featured, 3–4 older projects secondary, others removed.
7. Replace the skills grid with grouped skills; run the exclusion check from section 5.
8. Export the current resume (`Russel_Nolasco_Software_Engineer_Resume.docx`) to PDF, add it to the repo's public assets, update the button link, and delete the old PDF.
9. Update page title, meta description, and favicon if needed.
10. Test at 360px and 1280px; run the production build; check the dark and light themes.
11. Deploy through Vercel and verify the live URL; update the portfolio link on the resume if it changes.

## 10. Open questions for the owner

- City for the contact line.
- Repo name for the portfolio, and whether to keep the current illustration.
- ContainerTrack: repo link, demo link, and team size (five vs six).
- Which older projects to keep (default: Instant Mern Noodles, Zoomy, Queueing Management System, Future Vault).
- Whether to show the "open to roles" line.
- Results for the Databricks email work and the ETL time-saved figure (leave out until confirmed).
- Official titles of the OOCL cybersecurity, AI, and leadership trainings.
- Whether to include the 30,000-record pagination personal project (needs repo and details).
- Confirm "about 5" Spiralytics clients.
