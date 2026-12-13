# Sesanaag Tech Solutions — Design System

## 1. Brand Identity

**Brand:** Sesanaag Tech Solutions

**Positioning:** A technology and developer ecosystem connecting businesses with practical digital infrastructure, AI-powered workflows, and skilled specialists.

**Core Philosophy:** Foundation. Build reliable systems first, then scale through technology, automation, and people.

**Brand Message:** We Build. We Connect. We Deliver.

## 2. Design Direction

Maintain the existing website's visual identity.

- Premium, modern technology aesthetic.
- Minimalist layouts with strong visual hierarchy.
- Cinematic backgrounds and subtle motion.
- Clean typography and generous spacing.
- Professional rather than overly futuristic.
- Consistent dark and light themes.

Do not redesign the existing identity unnecessarily.

## 3. Theme System

### Dark Theme
- Preserve the existing deep green / black technology aesthetic.
- Use subtle gradients and glass-like surfaces.
- Maintain readable contrast.
- Use existing accent colors.

### Light Theme
- Preserve the existing warm cream background.
- Use the existing green and blue accents.
- Avoid pure black backgrounds.
- Maintain consistent contrast and component styling.

### Implementation
- Continue using the existing `next-themes` setup.
- Respect the existing theme provider.
- Use CSS variables and theme-aware Tailwind classes.
- Avoid hardcoded dark-only component styling.

## 4. Typography

- Preserve existing typography and font configuration.
- Use clear, prominent headings.
- Keep body text readable and concise.
- Use consistent font weights and spacing.
- Avoid unnecessary decorative fonts.

## 5. Website Architecture

### Global Layout
- Navbar
- Main content
- Footer

### Main Sections
1. Hero — Foundation
2. Foundation — What We Build
3. Our Ecosystem — Products
4. Specialists & Skill Matching
5. The Academy & Developer Network

### Shared Components
- Navbar
- Footer
- ThemeToggle
- ShinyText
- Reusable buttons
- Section headings
- Cards
- Form elements

## 6. Navigation

Navbar should provide access to:
- Home
- Foundation
- Services
- Ecosystem
- Specialists
- Academy

Primary navigation CTA:
**Start a Project**

The navbar must be responsive and preserve the existing theme toggle.

## 7. Client Services

Two primary commercial offerings:

### Web & AI Business Infrastructure
Custom Next.js websites, booking portals, and internal dashboards designed around business ownership and reduced SaaS dependency.

### AI-Powered Content & Outreach Studio
Human-led niche discovery and AI-assisted content workflows for consistent social media presence and inbound lead generation.

## 8. Ecosystem Products

### Ananta Outbound & Intake Engine
Internal AI pipeline for lead discovery, diagnostic audits, and milestone management.

### Sheys Transfers
Independent fintech application for accounting, income tracking, invoicing, and tax compliance automation.

Sheys Transfers must be presented as a separate application, not as a module of Ananta Outbound.

## 9. Specialists & Skill Matching

Provide a filterable specialist directory:

- All
- Full-Stack Web
- AI & Automation
- Social & Content

Explain how client requirements are matched with specialists under senior architectural oversight.

## 10. Academy & Developer Network

The Academy develops rising developers and creators through:

- System Operations training.
- AI English & Communication Bot.
- Telegram Task Bot (Dev Pod).

Include a Join the Network application form.

## 11. Forms & Conversion

### Project Inquiry
Primary CTA: Start a Project.

### Developer Application
Primary CTA: Join the Network.

Both forms should:
- Have clear labels.
- Include basic validation.
- Be mobile-friendly.
- Submit inquiries through WhatsApp: +91 9082229021.
- Format submitted information into a readable WhatsApp message.

## 12. Development Standards

- Framework: Next.js 15.5
- UI: React 19
- Language: TypeScript
- Styling: Tailwind CSS 4
- Animation: Framer Motion
- Theme: next-themes
- Icons: lucide-react

### Code Principles
- Use reusable components.
- Keep data separate from presentation.
- Use strong TypeScript types.
- Avoid unnecessary dependencies.
- Preserve existing working functionality.
- Ensure responsive layouts.
- Avoid duplicated components.
- Keep accessibility in mind.

## 13. Implementation Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Foundation.tsx
│   │   ├── Services.tsx
│   │   ├── Ecosystem.tsx
│   │   ├── Specialists.tsx
│   │   └── Academy.tsx
│   │
│   ├── ui/
│   │   ├── ShinyText.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── Button.tsx
│   │   └── SectionHeading.tsx
│   │
│   └── providers/
│       └── ThemeProviders.tsx
│
└── data/
    ├── services.ts
    ├── ecosystem.ts
    ├── specialists.ts
    └── academy.ts
```

This is the target architecture, not an instruction to overwrite or delete existing files.

## 14. Final Design Objective

Sesanaag Tech Solutions should communicate two things clearly:

1. Businesses can hire us today for websites, digital infrastructure, and AI-powered content and outreach.
2. We are building a broader ecosystem of products, specialists, and trained developers.

The website must make both propositions understandable without confusing internal products with currently available client services.