# Rayan Pay

Bilingual (English LTR & Arabic RTL) web application for **Rayan Pay**, a Saudi digital payment gateway built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (`^15.3.3`, App Router, static prerendering)
- **UI Library**: [React](https://react.dev/) (`^19.1.0`)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (`^5.8.3`, strict mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`^4.1.8`) via `@tailwindcss/postcss`
- **Icons**: [Lucide React](https://lucide.dev/) (`^0.511.0`)
- **Fonts**: `Inter`, `IBM Plex Sans Arabic`, and `JetBrains Mono` loaded via `next/font/google`
- **Linting**: ESLint (`^9.28.0`) with `eslint-config-next` (`next/core-web-vitals`, `next/typescript`)

---

## Routes & Internationalization

The application uses separate Next.js route groups to render dedicated `<html>` directionality (`dir="ltr"` vs. `dir="rtl"`) and localized typography:

| Route | Locale | Direction | Page View |
| :--- | :--- | :--- | :--- |
| `/` | `en` | LTR | `HomePageView` |
| `/en` | `en` | LTR | `HomePageView` |
| `/solutions` | `en` | LTR | `SolutionsPageView` |
| `/en/solutions` | `en` | LTR | `SolutionsPageView` |
| `/ar` | `ar` | RTL | `HomePageView` |
| `/ar/solutions` | `ar` | RTL | `SolutionsPageView` |

- English and Arabic copy dictionaries live in `src/lib/i18n/en.ts` and `src/lib/i18n/ar.ts`, typed by `src/lib/i18n/types.ts`.
- Navigation and language-switching helpers (`getDictionary`, `getPageHref`, `getSwitchLocaleHref`) are in `src/lib/i18n/index.ts`.

---

## Project Structure

```text
.
├── .eslintrc.json                 # ESLint config (next/core-web-vitals, next/typescript)
├── .gitignore                     # Git ignore rules for Next.js, Node, TypeScript, and Vercel
├── next.config.ts                 # Next.js configuration (images.unoptimized = true)
├── package.json                   # Project dependencies and npm scripts
├── package-lock.json              # Locked dependency tree
├── postcss.config.mjs             # PostCSS plugin config (@tailwindcss/postcss)
├── tsconfig.json                  # TypeScript configuration (@/* -> ./src/*)
├── public/
│   └── assets/
│       └── figma/                 # 87 exported SVG icons, illustrations, and brand marks
└── src/
    ├── app/
    │   ├── globals.css            # Tailwind v4 import, CSS theme tokens, font & scroll rules
    │   ├── (ltr)/                 # English (LTR) route group
    │   │   ├── layout.tsx         # Sets RootDocument with locale="en"
    │   │   ├── page.tsx           # "/" home page
    │   │   ├── solutions/
    │   │   │   └── page.tsx       # "/solutions" page
    │   │   └── en/
    │   │       ├── page.tsx       # "/en" home page
    │   │       └── solutions/
    │   │           └── page.tsx   # "/en/solutions" page
    │   └── (rtl)/                 # Arabic (RTL) route group
    │       ├── layout.tsx         # Sets RootDocument with locale="ar"
    │       └── ar/
    │           ├── page.tsx       # "/ar" home page
    │           └── solutions/
    │               └── page.tsx   # "/ar/solutions" page
    ├── components/
    │   ├── home/                  # Home page sections
    │   │   ├── HomeHeroSection.tsx
    │   │   ├── PaymentMethodsStrip.tsx
    │   │   ├── FeaturesSection.tsx
    │   │   ├── BenefitsSection.tsx
    │   │   ├── HowItWorksSection.tsx
    │   │   └── SecuritySection.tsx
    │   ├── solutions/             # Solutions page sections
    │   │   ├── SolutionsHeroSection.tsx
    │   │   ├── CoreSolutionsSection.tsx
    │   │   ├── PaymentExperienceSection.tsx
    │   │   ├── UseCasesSection.tsx
    │   │   └── IntegrationSection.tsx
    │   ├── layout/                # Document shell and chrome
    │   │   ├── RootDocument.tsx   # Configures fonts, <html lang/dir>, and ModalProvider
    │   │   ├── SiteHeader.tsx     # Top navigation bar, locale switch, and modal triggers
    │   │   └── SiteFooter.tsx     # Footer navigation, brand assets, and legal/contact links
    │   ├── pages/                 # Page compositions
    │   │   ├── HomePageView.tsx
    │   │   └── SolutionsPageView.tsx
    │   ├── sections/              # Shared cross-page sections
    │   │   ├── WavyTransitionSection.tsx
    │   │   └── FinalCtaSection.tsx
    │   └── ui/                    # Reusable UI primitives and state
    │       ├── Button.tsx
    │       ├── DirectionalArrow.tsx
    │       └── ModalContext.tsx   # Client modal provider ("getStarted", "login", "docs")
    └── lib/
        └── i18n/                  # Localization dictionaries and routing helpers
            ├── index.ts
            ├── types.ts
            ├── en.ts
            └── ar.ts
```

---

## Module Breakdown

### `src/app/`
- **`globals.css`**: Imports `@import "tailwindcss";`, defines brand palette tokens (`--bg-page`, `--brand-emerald`, `--brand-gold`, `--text-primary`, etc.), maps Tailwind `@theme inline` colors/fonts, and sets body font-family by `html[dir="rtl"]` vs. `html[dir="ltr"]`.
- **`(ltr)` & `(rtl)`**: Route-group layouts wrap pages in `RootDocument` with `"en"` or `"ar"` so server-rendered HTML has the right `lang` and `dir` attributes immediately.

### `src/components/layout/`
- **`RootDocument.tsx`**: Loads `Inter`, `IBM_Plex_Sans_Arabic`, and `JetBrains_Mono`, attaches their CSS variables to `<html>`, and wraps children in `ModalProvider`.
- **`SiteHeader.tsx`**: Navigation header with links between Home and Solutions, language switcher (EN/AR), and triggers for Login / Get Started modals.
- **`SiteFooter.tsx`**: Footer layout with localized links and brand visuals.

### `src/components/home/`
- **`HomeHeroSection.tsx`**: Hero banner highlighting payment capabilities and primary CTAs.
- **`PaymentMethodsStrip.tsx`**: Supported payment methods strip.
- **`FeaturesSection.tsx`**: Core platform feature cards.
- **`BenefitsSection.tsx`**: Business value propositions.
- **`HowItWorksSection.tsx`**: Step-by-step onboarding and payment flow.
- **`SecuritySection.tsx`**: Security and compliance highlights.

### `src/components/solutions/`
- **`SolutionsHeroSection.tsx`**: Hero section for the Solutions page.
- **`CoreSolutionsSection.tsx`**: Breakdown of core payment products.
- **`PaymentExperienceSection.tsx`**: Checkout and customer payment experience showcase.
- **`UseCasesSection.tsx`**: Industry and merchant use cases.
- **`IntegrationSection.tsx`**: Developer/API integration overview.

### `src/components/sections/` & `src/components/ui/`
- **`WavyTransitionSection.tsx`**: Shared transition banner linking between Home and Solutions pages.
- **`FinalCtaSection.tsx`**: Shared bottom call-to-action section.
- **`ModalContext.tsx`**: React Context + accessible dialog (`Escape` to close, backdrop click to close) supporting `getStarted`, `login`, and `docs` modals.
- **`Button.tsx` & `DirectionalArrow.tsx`**: Shared button styling and RTL-aware directional arrows.

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested with `@types/node` `^22.15.29`) and `npm`

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (English) or [http://localhost:3000/ar](http://localhost:3000/ar) (Arabic).

### Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Starts Next.js development server |
| `build` | `npm run build` | Creates an optimized production build |
| `start` | `npm run start` | Serves the production build locally |
| `lint` | `npm run lint` | Runs Next.js ESLint checks |
| Typecheck | `npx tsc --noEmit` | Runs TypeScript compiler check without emitting files |

---

## Deploying to Vercel

This repository is ready for zero-configuration deployment on [Vercel](https://vercel.com/):

1. Import `mr-Dinesh-pro/rayan_pay` in Vercel.
2. Keep the default **Next.js** framework preset (`npm install`, `npm run build`).
3. No environment variables are required.
4. All pages are statically prerendered at build time, and `next.config.ts` sets `images: { unoptimized: true }` for direct serving of the static SVG assets in `public/assets/figma/`.
