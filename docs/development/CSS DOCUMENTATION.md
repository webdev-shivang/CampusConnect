# CampusConnect — CSS Documentation

## 1. Overview

CampusConnect uses a **modular, component-oriented CSS architecture** for the College Student Portal frontend.

Instead of maintaining one large stylesheet, the CSS is divided according to responsibility:

```text
base → layout → components → pages
```

This separation makes the stylesheet easier to:

- understand
- maintain
- debug
- extend
- reuse
- modify without introducing unintended side effects

The entire CSS system is exposed to the HTML through a single `style.css` file. `style.css` does not contain component styles; it only controls the import order.

---

# 2. CSS Folder Structure

```text
frontend/
└── css/
    ├── base/
    │   ├── variables.css
    │   ├── reset.css
    │   ├── base.css
    │   ├── typography.css
    │   ├── utilities.css
    │   └── accessibility.css
    │
    ├── layout/
    │   ├── grid.css
    │   ├── header.css
    │   ├── navigation.css
    │   ├── section.css
    │   └── footer.css
    │
    ├── components/
    │   ├── buttons.css
    │   ├── hero.css
    │   ├── cards.css
    │   ├── tables.css
    │   ├── forms.css
    │   └── skip-link.css
    │
    ├── pages/
    │   ├── home.css
    │   ├── about.css
    │   ├── contact.css
    │   ├── departments.css
    │   ├── faculty.css
    │   └── registration.css
    │
    └── style.css
```

This structure is explicitly defined in the CSS architecture reference.

---

# 3. CSS Architecture

The project follows four major layers.

| Layer | Responsibility |
|---|---|
| `base/` | Global foundations and design tokens |
| `layout/` | Page-level structural layout |
| `components/` | Reusable UI components |
| `pages/` | Page-specific customization |
| `style.css` | Import orchestration |

The hierarchy can be visualized as:

```text
                    style.css
                        │
          ┌─────────────┴─────────────┐
          │                           │
        BASE                        LAYOUT
          │                           │
    Global rules                 Structure
    Design tokens                Header
    Typography                   Navigation
    Reset                        Sections
    Accessibility               Footer
          │                           │
          └─────────────┬─────────────┘
                        │
                   COMPONENTS
                        │
              ┌─────────┼─────────┐
              │         │         │
            Buttons    Cards     Forms
            Hero       Tables    Skip Link
                        │
                        ▼
                      PAGES
                        │
              Page-specific overrides
```

The cascade order is intentional and should not be changed.

---

# 4. Design Tokens — `base/variables.css`

## Purpose

`variables.css` is the **single source of truth** for the visual design system.

It contains CSS custom properties for:

- colors
- typography
- spacing
- border radius
- borders
- shadows
- container width
- transitions
- z-index
- opacity
- breakpoint references

It deliberately contains no component selectors.

---

## 4.1 Color System

### Brand colors

```css
--clr-primary: #1E3A8A;
--clr-primary-dark: #172554;
--clr-secondary: #0F172A;
--clr-accent: #2563EB;
```

These colors establish the primary CampusConnect visual identity.

### Surface colors

```css
--clr-bg: #F8FAFC;
--clr-surface: #FFFFFF;
--clr-white: #FFFFFF;
```

The application uses a light background with white surfaces for cards, forms and other elevated elements.

### Text colors

```css
--clr-text: #0F172A;
--clr-text-light: #475569;
--clr-placeholder: #94A3B8;
```

### Border colors

```css
--clr-border: #E2E8F0;
--clr-border-valid: #CBD5E1;
```

### State colors

```css
--clr-success: #16A34A;
--clr-warning: #D97706;
--clr-danger: #DC2626;
```

The system also defines table, hover and scrollbar-specific surface colors.

---

# 5. Typography System

The primary font stack is:

```css
--font-body: Inter, system-ui, sans-serif;
```

The project uses a semantic font-size scale:

```css
--fs-900
--fs-800
--fs-700
--fs-600
--fs-500
--fs-400
--fs-300
```

The largest heading sizes use `clamp()` to provide fluid typography across viewport sizes.

Line heights are standardized:

```css
--line-height-base: 1.7;
--line-height-heading: 1.2;
```

This allows the typography system to remain consistent throughout the application.

---

# 6. Spacing System

Spacing is controlled through reusable tokens:

```css
--space-1: .5rem;
--space-2: 1rem;
--space-3: 1.5rem;
--space-4: 2rem;
--space-5: 3rem;
--space-6: 4rem;
--space-7: 5rem;
```

Instead of repeatedly writing arbitrary values such as:

```css
margin: 27px;
padding: 31px;
gap: 18px;
```

components should use the spacing scale:

```css
padding: var(--space-4);
gap: var(--space-2);
margin-top: var(--space-6);
```

This keeps spacing visually consistent.

---

# 7. Radius System

The project defines five radius levels:

```css
--radius-sm: .35rem;
--radius-md: .75rem;
--radius-lg: 1rem;
--radius-xl: 1.5rem;
--radius-pill: 999px;
```

Typical usage:

| Token | Typical use |
|---|---|
| `radius-sm` | Small controls |
| `radius-md` | Inputs and compact elements |
| `radius-lg` | Cards, panels |
| `radius-xl` | Hero imagery and large surfaces |
| `radius-pill` | Buttons and navigation links |

---

# 8. Shadow System

Three elevation levels are available:

```css
--shadow-sm
--shadow-md
--shadow-lg
```

Example:

```css
.card {
    box-shadow: var(--shadow-md);
}
```

Using standardized shadows prevents every component from developing a different visual elevation.

---

# 9. Transition and Layering System

Transitions:

```css
--duration-fast: 200ms;
--duration-base: 300ms;
--duration-slow: 400ms;
--duration-slower: 450ms;
```

Z-index:

```css
--z-base: 1;
--z-dropdown: 10;
--z-sticky-header: 1000;
```

The sticky header therefore has a clearly defined stacking level rather than relying on arbitrary numbers.

The project also maintains a breakpoint reference:

```text
576px   → small
768px   → medium
992px   → large
1200px  → extra large
1400px  → extra extra large
```

The breakpoint variables are documentation references; vanilla CSS cannot directly interpolate custom properties into `@media` conditions.

---

# 10. CSS Reset — `base/reset.css`

The reset removes browser inconsistencies.

Important rules include:

```css
*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

Images are normalized:

```css
img,
picture {
    display: block;
    max-width: 100%;
    height: auto;
}
```

Form controls inherit the application's typography:

```css
input,
button,
textarea,
select {
    font: inherit;
}
```

Default list styling and anchor decoration are also normalized.

The reset intentionally focuses on browser normalization rather than design decisions.

---

# 11. Global Base Styles — `base/base.css`

This file establishes the default page environment.

The body receives:

```css
font-family: var(--font-body);
font-size: var(--fs-400);
line-height: var(--line-height-base);
color: var(--clr-text);
background: var(--clr-bg);
```

It also handles:

- text selection
- custom scrollbar styling
- mobile body typography

The scrollbar uses the primary brand color for the thumb and the border color for the track.

---

# 12. Typography — `base/typography.css`

Typography is globally controlled here.

Headings:

```css
h1,
h2,
h3,
h4 {
    line-height: var(--line-height-heading);
    color: var(--clr-secondary);
    font-weight: 700;
}
```

Paragraphs:

```css
p {
    color: var(--clr-text-light);
    margin-bottom: var(--space-2);
    max-width: 70ch;
}
```

The `70ch` maximum improves readability by preventing excessively long text lines.

Content lists inside `<main>` receive spacing and indentation.

Links receive transition effects and the primary brand color.

---

# 13. Utility Classes — `base/utilities.css`

Utilities provide small, single-purpose helpers.

Available utilities include:

```text
.visually-hidden
.text-center
.mt-2
.mb-2
.shadow
.rounded
.surface
```

Examples:

```html
<p class="text-center">Centered content</p>
```

```html
<div class="surface rounded shadow">
    ...
</div>
```

The `.visually-hidden` utility is particularly useful for accessibility because content can remain available to assistive technologies without being visually displayed.

---

# 14. Accessibility — `base/accessibility.css`

Accessibility is treated as a global concern.

## Focus indicators

Keyboard-focused elements receive:

```css
:focus-visible {
    outline: 3px solid var(--clr-accent);
    outline-offset: 4px;
}
```

This ensures keyboard users can identify the currently focused control.

## Reduced motion

Users who have enabled reduced motion at the operating-system level receive reduced animations and transitions:

```css
@media (prefers-reduced-motion: reduce) {
    ...
}
```

This is an important accessibility feature for users sensitive to motion.

---

# 15. Skip Link — `components/skip-link.css`

The skip link provides keyboard users with a way to bypass repeated header/navigation content.

Normally it remains outside the visible viewport:

```css
.skip-link {
    top: -100%;
}
```

When keyboard-focused:

```css
.skip-link:focus-visible {
    top: var(--space-2);
}
```

This follows a common accessible-navigation pattern.

---

# 16. Container and Grid — `layout/grid.css`

The `.container` class is the main horizontal layout primitive.

```css
.container {
    width: min(100% - 2rem, var(--container));
    margin-inline: auto;
}
```

The maximum width is controlled by:

```css
--container: 1200px;
```

Therefore, most page content remains centered and constrained to a readable width.

---

# 17. Header — `layout/header.css`

The header is sticky:

```css
.site-header {
    position: sticky;
    top: 0;
    z-index: var(--z-sticky-header);
}
```

It uses:

- translucent white background
- backdrop blur
- bottom border
- subtle shadow

Branding is divided into:

```text
.site-header__brand
.site-header__role
.site-header__tagline
```

This separates the visual hierarchy of the site identity, portal role and tagline.

---

# 18. Navigation — `layout/navigation.css`

Desktop navigation uses Flexbox:

```css
.nav-list {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--space-2);
    flex-wrap: wrap;
}
```

Navigation links use pill-shaped borders:

```css
border-radius: var(--radius-pill);
```

Hover behavior includes:

```css
background: var(--clr-primary);
color: var(--clr-white);
transform: translateY(-2px);
```

The current page can be indicated through:

```css
.nav-list a[aria-current="page"]
```

---

## Mobile Navigation

At `768px` and below, the navigation changes into a hamburger-controlled dropdown.

The hamburger is initially hidden:

```css
.nav-toggle {
    display: none;
}
```

On mobile:

```css
.nav-toggle {
    display: block;
}
```

The navigation list becomes an absolutely positioned dropdown.

JavaScript controls the `.active` state, while CSS controls its visual behavior.

The `.nav-toggle.active` selectors also transform the three hamburger bars into a close icon.

The project specifically retained this dropdown implementation because it matches the `.active` state driven by the navigation JavaScript.

---

# 19. Section Layout — `layout/section.css`

Generic sections use:

```css
.section {
    padding-block: clamp(3rem, 6vw, 6rem);
}
```

This creates responsive vertical spacing without requiring many breakpoint-specific declarations.

The main content area also has:

```css
main {
    min-height: 70vh;
}
```

This helps prevent short pages from producing an excessively compressed footer layout.

---

# 20. Footer — `layout/footer.css`

The footer uses a dark surface:

```css
background: var(--clr-secondary);
```

and a primary-colored top border:

```css
border-top: var(--border-width-lg) solid var(--clr-primary);
```

Desktop layout uses Flexbox to place copyright information and footer navigation side-by-side.

On mobile, the content becomes vertically stacked and centered.

Footer links also receive an animated underline using the `::after` pseudo-element.

---

# 21. Buttons — `components/buttons.css`

Buttons are implemented as a reusable component:

```html
<a class="btn btn-primary">...</a>
```

or:

```html
<button class="btn btn-primary">...</button>
```

The base `.btn` provides:

- Flexbox alignment
- minimum height
- padding
- pill-shaped border radius
- typography
- transitions
- cursor behavior

---

## Button variants

### Primary

```css
.btn-primary
```

Used for the main action.

Characteristics:

- primary blue background
- white text
- medium shadow
- darker hover state
- elevation on hover

### Secondary

```css
.btn-secondary
```

Used for secondary actions.

Characteristics:

- white background
- blue border
- blue text
- blue filled hover state

---

## Button modifiers

```text
.btn-block
.btn-small
.btn-large
```

These modify button dimensions without duplicating the base component.

The mobile breakpoint makes buttons full width.

---

# 22. Hero Component — `components/hero.css`

The hero is primarily used on the homepage.

Its layout uses CSS Grid:

```css
.hero__inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
}
```

This produces a two-column desktop layout:

```text
┌───────────────────────┬───────────────────────┐
│                       │                       │
│   Hero content        │   Hero image          │
│                       │                       │
└───────────────────────┴───────────────────────┘
```

The hero also includes decorative pseudo-elements:

```css
.hero::before
.hero::after
```

These create blurred circular background decorations without requiring additional HTML elements.

The hero image uses:

```css
border-radius: var(--radius-xl);
box-shadow: var(--shadow-lg);
```

and has a subtle hover scale effect.

At `992px` and below, the two-column layout becomes a single-column layout and the media is moved above the content.

---

# 23. Cards — `components/cards.css`

The card component is used primarily by the Faculty Directory.

The HTML follows the reusable structure:

```html
<article class="card">
    <img class="card__image">

    <div class="card__body">
        <h2 class="card__title">Name</h2>
        <p class="card__subtitle">Designation</p>
        <p class="card__description">Department</p>
        <p class="card__action">
            <a href="#">Send Email</a>
        </p>
    </div>
</article>
```

The faculty page therefore does not need a separate custom card implementation. It composes the shared `card-grid` and `card` components.

---

# 24. Tables — `components/tables.css`

The department directory uses:

```html
<table class="data-table">
```

The component is responsible for general table presentation, while the department page adds semantic column-specific emphasis.

The page-specific rules are:

```css
.data-table td:first-child {
    font-weight: 600;
}

.data-table td:nth-child(2) {
    color: var(--clr-primary);
    font-weight: 700;
}
```

Therefore:

- department names receive stronger typography
- department codes receive the primary brand color

This separation keeps generic table behavior inside the component and department-specific styling inside `pages/departments.css`.

---

# 25. Forms — `components/forms.css`

The form component is shared by:

- Contact
- Registration

The general structure is based around:

```text
.form
 ├── fieldset
 │    ├── legend
 │    └── .form-field
 │
 └── button
```

Individual fields use:

```css
.form-field
```

Radio groups use:

```css
.form-radio-group
.form-radio-option
```

The form component also handles validation states.

For example:

```css
.form input:valid
```

uses the valid border treatment, while:

```css
.form input:invalid:focus
```

uses the danger color.

Radio controls use the brand color through:

```css
accent-color: var(--clr-primary);
```

At `768px` and below, fieldsets become single-column layouts and the submit button becomes full width.

---

# 26. Page-Specific Styles

The `pages/` directory contains styles that should only affect individual pages.

This is important because reusable components should not contain page-specific assumptions.

---

## 26.1 Home — `pages/home.css`

The homepage currently requires no page-specific overrides.

It is composed using:

```text
hero
buttons
section
layout
```

The file is intentionally retained as a future extension point.

---

## 26.2 About — `pages/about.css`

The About page contains two custom layouts.

### Introduction

```css
#introduction {
    display: grid;
    grid-template-columns: 1.2fr .8fr;
}
```

This creates a larger text column and a smaller image column.

The image receives:

```css
border-radius: var(--radius-xl);
box-shadow: var(--shadow-lg);
```

### What We Provide

```css
#what-we-provide {
    display: grid;
    gap: var(--space-4);
}
```

At `992px` and below, the introduction becomes a single-column layout.

---

## 26.3 Contact — `pages/contact.css`

The contact page customizes the `<address>` element.

It behaves like a surface/card:

```css
address {
    background: var(--clr-surface);
    border: var(--border-width-sm) solid var(--clr-border);
    border-radius: var(--radius-lg);
    padding: var(--space-4);
    box-shadow: var(--shadow-sm);
}
```

The page-specific file therefore adds presentation without modifying the global HTML semantics.

---

## 26.4 Departments — `pages/departments.css`

The department page only adds column-specific emphasis.

```css
.data-table td:first-child
```

styles the department name.

```css
.data-table td:nth-child(2)
```

styles the department code.

This is an example of a good separation between **component CSS** and **page CSS**.

---

## 26.5 Faculty — `pages/faculty.css`

The Faculty page currently has no custom CSS.

It is entirely composed using the reusable card-grid component.

The stylesheet remains available for future faculty-specific requirements.

---

## 26.6 Registration — `pages/registration.css`

The Registration page also currently has no page-specific overrides.

Its UI is composed from the shared form component.

Future registration-specific styling can be added here without modifying the generic form component.

---

# 27. Master Stylesheet — `style.css`

`style.css` is intentionally an **import-only manifest**.

It should not contain normal selectors.

The import order is:

```text
1. Base
2. Layout
3. Components
4. Pages
```

The actual manifest imports the foundational styles first, followed by layout, reusable components and finally page overrides.

Conceptually:

```css
/* BASE */
@import ...;

/* LAYOUT */
@import ...;

/* COMPONENTS */
@import ...;

/* PAGES */
@import ...;
```

### Why the order matters

CSS follows the cascade.

For example:

```text
base
  ↓
layout
  ↓
component
  ↓
page override
```

A page-specific rule can therefore intentionally override a generic component rule without requiring excessive specificity.

**Do not reorder the imports.**

---

# 28. Responsive Design Strategy

The project primarily uses three practical responsive thresholds:

```text
576px
768px
992px
```

### ≤ 576px

Used for:

- smaller body typography
- smaller headings
- full-width buttons
- tighter container spacing

### ≤ 768px

Used for:

- mobile navigation
- hamburger menu
- stacked footer
- single-column forms
- mobile radio groups

### ≤ 992px

Used for:

- collapsing hero layout
- stacking About page introduction
- adjusting hero media positioning

This is a **mobile-first-compatible responsive architecture**, although many base desktop styles are declared first and then adapted through media queries.

---

# 29. Naming Convention

The project primarily uses descriptive component classes.

Examples:

```text
.site-header
.site-nav
.nav-list
.hero
.hero__content
.hero__media
.card
.card__body
.card__title
.data-table
.form
.form-field
```

The architecture generally follows BEM-style naming for component elements:

```text
.block
.block__element
```

For example:

```text
.hero
.hero__content
.hero__heading
.hero__media
```

However, some existing classes intentionally use single-hyphen modifiers:

```text
.btn-primary
.btn-secondary
.btn-small
.btn-large
.form-field
.form-radio-group
```

These were retained because they already exist in the shipped HTML. Renaming them would require corresponding HTML changes.

---

# 30. Refactoring Principles

The CSS refactor addressed several problems from the original stylesheet.

### Duplicate navigation rules

Multiple conflicting navigation definitions existed.

The dropdown implementation was retained because it matches the JavaScript `.active` state.

### Duplicate section rules

Multiple `.section` declarations were consolidated into one responsive `clamp()` rule.

### Duplicate typography

Repeated heading margin rules were removed.

### Split paragraph rules

Paragraph styling was consolidated.

### Split image rules

Image sizing rules were merged into the reset.

### Missing list styling

Main-content list spacing was restored.

### Accessibility improvement

A keyboard-accessible skip link was added.

These changes reduce duplication and make the cascade more predictable.

---

# 31. How to Modify the Design

## Change the primary brand color

Modify:

```css
--clr-primary
```

in:

```text
base/variables.css
```

Do not individually modify every button, navigation link or table component.

---

## Change the global font

Modify:

```css
--font-body
```

Example:

```css
--font-body: "Inter", system-ui, sans-serif;
```

---

## Change the container width

Modify:

```css
--container: 1200px;
```

For example:

```css
--container: 1280px;
```

This automatically affects `.container`.

---

## Change global spacing

Modify the spacing tokens:

```css
--space-1
--space-2
--space-3
...
```

Components using those variables will automatically inherit the change.

---

## Change button appearance

Modify:

```text
components/buttons.css
```

Do not modify individual HTML buttons unless the semantic structure itself needs to change.

---

## Change the navigation

Modify:

```text
layout/navigation.css
```

The JavaScript-controlled `.active` state should remain compatible with the CSS.

---

## Change only one page

Use the corresponding file:

```text
pages/home.css
pages/about.css
pages/contact.css
pages/departments.css
pages/faculty.css
pages/registration.css
```

Do not add page-specific rules to a global component unless the change is genuinely reusable.

---

# 32. Recommended Development Workflow

When adding a new style, determine its scope first.

### Step 1 — Is it a global value?

Use:

```text
base/variables.css
```

Example:

```css
--clr-new-brand-color: ...;
```

### Step 2 — Is it browser normalization?

Use:

```text
base/reset.css
```

### Step 3 — Is it global typography?

Use:

```text
base/typography.css
```

### Step 4 — Is it page structure?

Use:

```text
layout/
```

### Step 5 — Is it reusable UI?

Use:

```text
components/
```

### Step 6 — Is it specific to one page?

Use:

```text
pages/
```

This prevents the stylesheet from gradually returning to a monolithic structure.

---

# 33. Rules for Maintaining the Architecture

When extending the project:

1. **Do not place everything in `style.css`.**
2. **Keep `style.css` import-only.**
3. **Do not reorder imports.**
4. **Use existing design tokens before introducing new values.**
5. **Prefer reusable components over page-specific duplication.**
6. **Keep page-specific rules inside `pages/`.**
7. **Avoid unnecessary selector specificity.**
8. **Use existing responsive breakpoints where possible.**
9. **Preserve `:focus-visible` states.**
10. **Respect `prefers-reduced-motion`.**
11. **Do not rename classes without updating the HTML.**
12. **Keep layout rules separate from component appearance.**

---

# 34. CSS Architecture Summary

CampusConnect's stylesheet can be understood as five levels:

```text
DESIGN SYSTEM
    │
    ├── Colors
    ├── Typography
    ├── Spacing
    ├── Radius
    ├── Shadows
    └── Breakpoints
            │
            ▼
GLOBAL FOUNDATION
    │
    ├── Reset
    ├── Body
    ├── Typography
    ├── Utilities
    └── Accessibility
            │
            ▼
LAYOUT
    │
    ├── Container
    ├── Header
    ├── Navigation
    ├── Sections
    └── Footer
            │
            ▼
COMPONENTS
    │
    ├── Buttons
    ├── Hero
    ├── Cards
    ├── Tables
    ├── Forms
    └── Skip Link
            │
            ▼
PAGES
    │
    ├── Home
    ├── About
    ├── Contact
    ├── Departments
    ├── Faculty
    └── Registration
```

The result is a CSS architecture in which **global decisions are centralized, structural decisions are separated from reusable UI, and page-specific requirements remain isolated**.

This makes the CampusConnect frontend significantly easier to scale as additional pages and components are introduced.