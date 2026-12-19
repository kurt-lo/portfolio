# portfolio-layout Specification

## Purpose

Defines how the portfolio is structured and presented: sidebar and top-bar navigation, section order, expandable experience rows, theming, the hero visual, and accessibility.

## Requirements

### Requirement: Visual structure
The site SHALL use a fixed sidebar layout on desktop (about 1024px and up) that collapses to a top bar with a menu button on narrower screens, and SHALL present Experience as expandable rows. The page SHALL be a single page with no separate case-study pages.

#### Scenario: Desktop layout (1280px)
- **WHEN** the page is viewed at 1280px wide
- **THEN** a sidebar is fixed on the left and content sits in one scrolling column
- **AND** the sidebar shows the owner's name, the navigation, the theme switch, and the email address at the bottom
- **AND** the navigation highlights the section currently in view while scrolling

#### Scenario: Phone layout (360px)
- **WHEN** the page is viewed at 360px wide
- **THEN** the sidebar is replaced by a top bar with a working menu button
- **AND** the page has no horizontal scroll

#### Scenario: Expandable experience rows
- **WHEN** a visitor activates an Experience row by click, tap, or the Enter key
- **THEN** its approved bullets are shown or hidden
- **AND** the OOCL Software Engineer row is open when the page loads

#### Scenario: Experience without JavaScript
- **WHEN** the page is rendered without JavaScript
- **THEN** every Experience row shows its bullets

### Requirement: Section order and navigation
The page SHALL present sections in this order: Hero, About, Experience, Projects, Skills, Contact. The navigation SHALL list Home, About, Experience, Projects, Skills, and Contact, and SHALL scroll to each section. Section labels SHALL be numbered and set in monospace, for example "01 — about".

#### Scenario: Visitor uses navigation
- **WHEN** a visitor activates a navigation item
- **THEN** the page scrolls to that section
- **AND** on a 360px screen the navigation stays usable through the menu button

### Requirement: Experience row structure
Each Experience row SHALL show the year on the left, the bold role in the middle, and the company on the right, with hairline dividers between rows.

#### Scenario: Visitor scans experience
- **WHEN** a visitor views the collapsed Experience rows
- **THEN** each row shows year, role, and company in that order, separated from the next row by a 1px line

### Requirement: Dark theme by default with a teal accent
The site SHALL default to a near-black theme (background #0a0a0a) with grey body text and white headings. One teal accent SHALL be used only for links, focus rings, and the award badge. Borders SHALL be 1px hairlines, with no heavy shadows and no large colored blocks.

#### Scenario: First visit with no saved preference
- **WHEN** a visitor opens the site for the first time
- **THEN** the dark theme is applied unless the visitor's system prefers light, per the "system" setting
- **AND** the teal accent appears only on links, focus rings, and the award badge

### Requirement: Three-way theme switch
The site SHALL provide a theme switch with system, light, and dark options, and SHALL define a light theme with the same structure as the dark theme. The visitor's choice SHALL persist across visits.

#### Scenario: Visitor changes theme
- **WHEN** a visitor selects light, dark, or system
- **THEN** the whole page switches immediately to that theme
- **AND** the choice is still applied after a reload

### Requirement: Typography
The site SHALL set the name, section labels, chips, and small tags in a monospace font, and body text in a clean sans-serif with a comfortable line height and a narrow reading width.

#### Scenario: Visitor reads body text
- **WHEN** a visitor reads a paragraph on a 1280px screen
- **THEN** the line length stays within a narrow reading column

### Requirement: Hero visual
The hero SHALL show an "RN" initials badge in place of an illustration. The image source SHALL be changeable in one place in the content data so a photo can replace the badge. The old animated GIF SHALL NOT be shown.

#### Scenario: No photo supplied
- **WHEN** no photo path is set
- **THEN** the "RN" initials badge is shown

#### Scenario: Photo supplied later
- **WHEN** a photo path is set in the content data
- **THEN** a round photo with alt text replaces the badge without any component change

### Requirement: No scroll progress bar
The site SHALL NOT show a scroll progress bar.

#### Scenario: Visitor scrolls
- **WHEN** a visitor scrolls the page
- **THEN** no progress bar appears at the top of the viewport

### Requirement: Accessibility
The site SHALL provide alt text on all images, accessible names on icon-only links and buttons, WCAG AA contrast in both themes (including the teal accent on #0a0a0a and on the light background), a visible keyboard focus indicator, and keyboard-operable expandable rows. Animation SHALL respect `prefers-reduced-motion`.

#### Scenario: Keyboard navigation
- **WHEN** a visitor navigates by Tab and Enter
- **THEN** every link, button, and Experience row is reachable and operable
- **AND** the focused element shows a visible focus ring

#### Scenario: Reduced motion
- **WHEN** the visitor's system requests reduced motion
- **THEN** no entrance or scroll animation plays
