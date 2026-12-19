# site-quality Specification

## Purpose

Defines the technical qualities of the built portfolio: responsive behavior, a clean build, page metadata, the preserved analytics tag, and no unused assets or icon fonts.

## Requirements

### Requirement: Responsive and clean build
The site SHALL work from 360px to desktop widths without horizontal scroll or overlapping text, and the production build SHALL succeed without errors.

#### Scenario: Build and layout check
- **WHEN** the project is built and viewed at 360px and 1280px wide
- **THEN** the build succeeds without errors
- **AND** there is no horizontal scroll and no overlapping text at either width

### Requirement: Page metadata
The site SHALL set its page title, meta description, and social preview text to describe a Software Engineer portfolio, replacing the current "Kurtlo" title.

#### Scenario: Link preview
- **WHEN** the URL is shared or indexed
- **THEN** the title and description mention "Software Engineer"

### Requirement: Analytics tag preserved
The site SHALL keep the existing Google Tag Manager and gtag snippets exactly as they are, with no other analytics changes.

#### Scenario: Analytics unchanged
- **WHEN** the built page is compared with the page before this change
- **THEN** the GTM (GTM-NWMKLZ32) and gtag snippets are identical

### Requirement: No unused icon font
The site SHALL NOT load the devicon stylesheet once no content uses devicon classes.

#### Scenario: Devicon removed safely
- **WHEN** the devicon link is removed
- **THEN** the codebase contains no remaining `devicon-` class usage
- **AND** no icon on the page is missing or broken

### Requirement: No stale assets
The repository SHALL NOT keep the animated GIF, or images for projects removed from the site.

#### Scenario: Asset audit
- **WHEN** the assets folder is listed
- **THEN** only assets used by the page remain
