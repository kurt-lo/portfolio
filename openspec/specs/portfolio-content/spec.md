# portfolio-content Specification

## Purpose

Defines what the portfolio says about the owner as a Software Engineer: positioning, experience, projects, skills, resume, and contact details, and the rules that keep that content accurate and safe to publish.

## Requirements

### Requirement: Professional positioning
The site SHALL present the owner as a Software Engineer. The hero, About text, and page title SHALL NOT use "aspiring" or student-oriented wording.

#### Scenario: Visitor opens the home page
- **WHEN** a visitor loads the home page
- **THEN** the hero shows the name "Russel Kurt Nolasco." and the title "Software Engineer"
- **AND** the hero shows the tagline "Building Java (Spring Boot) services, Databricks/PySpark data pipelines, and Dynamics 365 integrations."
- **AND** no text on the page contains "aspiring web developer"

#### Scenario: Hero actions and links
- **WHEN** a visitor views the hero
- **THEN** a primary "View resume" button and a secondary "Contact" button are shown
- **AND** text links to GitHub, LinkedIn, and email are shown

### Requirement: About and education
The About section SHALL contain the approved paragraph and the education line (BS Information Technology, NU Laguna, 2024). It SHALL NOT claim a promotion "in under two years".

#### Scenario: Visitor reads About
- **WHEN** a visitor reads the About section
- **THEN** it states 2+ years of experience, the August 2024 start as Programmer, and the August 2026 move to Software Engineer
- **AND** the education line appears after the paragraph

### Requirement: Headline stat strip
The site SHALL show a stat strip under the hero with exactly four items: "2+ yrs" Experience, "125" Sales users reached by the Outlook add-in, "9" Cities served by the sales form, and "Best Capstone" ITA Bootcamp (four teams).

#### Scenario: Visitor views the stat strip
- **WHEN** a visitor scrolls past the hero
- **THEN** four stat items are shown, separated by thin vertical lines on wide screens
- **AND** no other numbers appear in the strip

### Requirement: Work experience section
The site SHALL include an Experience section, placed after About and before Projects, listing OOCL (Philippines) Inc. and Spiralytics Inc. with the approved bullets. Rows SHALL be ordered Software Engineer (OOCL, 2026), Programmer (OOCL, 2024), Full Stack Web Development Intern (Spiralytics, 2024).

#### Scenario: Visitor reads experience
- **WHEN** a visitor scrolls to Experience
- **THEN** the OOCL Software Engineer row, the OOCL Programmer row, and the Spiralytics row appear in that order with their date ranges
- **AND** every bullet matches approved content exactly
- **AND** no internal system name appears; generic terms such as "case process", "partner system", "call analytics tool", and "sales form" are used

#### Scenario: No team sizes or invented metrics
- **WHEN** the Experience section is inspected
- **THEN** it contains no team size for any employer
- **AND** the only numbers are the approved ones (125 North American sales users, nine cities, 2-3 minutes, three email sources with two new, hundreds to tens of thousands of emails per job, about 5 clients)

### Requirement: Featured project
The site SHALL feature ContainerTrack (ITA Bootcamp Capstone, Aug 2025 - Sep 2025) above all other projects, with its two approved bullets, its stack tags (Spring Boot, Kafka, MySQL, React, Vite, JUnit), and the Best Capstone Award result.

#### Scenario: Visitor views projects
- **WHEN** a visitor opens the Projects section
- **THEN** ContainerTrack is displayed first as a large featured card with an award badge
- **AND** older projects appear below it under a "More projects" heading

#### Scenario: ContainerTrack links
- **WHEN** a visitor views the ContainerTrack card
- **THEN** a "Code" button links to https://github.com/kurt-lo/capstone-group4
- **AND** no demo or live button is rendered, because no demo URL exists
- **AND** no dead link or placeholder button appears

#### Scenario: Team size
- **WHEN** a visitor reads the ContainerTrack card
- **THEN** it states a team of five

### Requirement: Supporting projects
The "More projects" area SHALL show only Instant Mern Noodles, Zoomy, Queueing Management System, and Future Vault, each keeping its existing Code, Live, and Demo links. Blogr, Navigation, Cars API, BookSwift, and the React YouTube clone SHALL NOT appear. The 30,000-record pagination project SHALL NOT appear.

#### Scenario: Older projects are curated
- **WHEN** a visitor views "More projects"
- **THEN** exactly four project cards are shown
- **AND** each card's existing links point to the same URLs as before the change

### Requirement: Grouped, accurate skills
The Skills section SHALL show text-labelled chips in four groups: Languages and frameworks, Data and messaging, Platform and DevOps, and Training. It SHALL contain only technologies listed in the approved content or used by a remaining project. It SHALL NOT include TypeScript, AWS, Kubernetes, microservices, or PostgreSQL. No item SHALL be icon-only.

#### Scenario: Visitor reads skills
- **WHEN** a visitor opens Skills
- **THEN** four labelled groups are shown, each chip showing its name as text

#### Scenario: Training group
- **WHEN** a visitor reads the Training group
- **THEN** it lists "React – The Complete Guide (Udemy)", "OOCL Cybersecurity training", "OOCL AI training", and "OOCL Leadership training"

#### Scenario: Exclusion check
- **WHEN** the built page and site content are searched for TypeScript, AWS, Kubernetes, microservices, and PostgreSQL
- **THEN** none of them is found

### Requirement: Current resume download
The site SHALL link "View resume" to the resume PDF kept in the repository. The owner maintains and replaces that file; this change does not edit or rename it.

#### Scenario: Visitor opens the resume
- **WHEN** a visitor activates "View resume"
- **THEN** the resume PDF in the repository opens or downloads

### Requirement: Contact section
The site SHALL include a "Get in touch" Contact section with the email address, a copy-to-clipboard button for it, a LinkedIn link, and a GitHub link. It SHALL show the location "Muntinlupa City". It SHALL NOT include a contact form, and SHALL NOT show an "open to roles" line.

#### Scenario: Visitor copies the email
- **WHEN** a visitor activates the copy button
- **THEN** the email address is copied to the clipboard
- **AND** the visitor gets a visible confirmation

#### Scenario: Location and no availability line
- **WHEN** a visitor reads the Contact section
- **THEN** it shows "Muntinlupa City"
- **AND** no text says the owner is open to roles

#### Scenario: Contact links
- **WHEN** a visitor follows the GitHub, LinkedIn, or email link
- **THEN** it opens github.com/kurt-lo, linkedin.com/in/kurtlo, or a mail message to the owner's address

### Requirement: Content integrity
Site content SHALL use only approved facts, with no invented employers, technologies, numbers, or outcomes. Bullets SHALL start with a strong action verb and avoid first-person pronouns. Approved bullets SHALL be used as written, even where one exceeds 25 words; any new bullet SHALL have 25 words or fewer. Spellings SHALL be exact: JavaScript, CI/CD, Spring Boot, PySpark, Dynamics 365, RabbitMQ, Apache Kafka.

#### Scenario: No placeholder or TODO text
- **WHEN** the built page is searched
- **THEN** no placeholder or TODO text appears anywhere in it
- **AND** no link points to an empty or placeholder URL

#### Scenario: No client names or system screenshots
- **WHEN** the page's images and text are reviewed
- **THEN** no client name and no screenshot of an OOCL system appears
