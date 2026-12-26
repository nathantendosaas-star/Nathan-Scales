# NSM Website Template Reference

> **Purpose:** A decision guide for NSM agents and developers selecting reusable website foundations. Read this before starting a client website, landing page, portfolio, or content-driven site.
>
> **Status:** Research shortlist, not yet a locally installed template library. These repositories are external source references. Do not assume their code has been copied into this repository.

Last reviewed: 2026-12-26

## Core strategy

NSM is building a curated library of approximately 50 high-quality website templates. The goal is to avoid building every client site from scratch while ensuring that different clients do not all receive the same generic-looking design.

Use shared foundations and reusable components, but preserve genuinely distinct visual directions. A template is a starting point, not a finished client design.

Prioritise:
- Strong visual identity, typography, imagery, spacing, and page hierarchy.
- Responsive behaviour designed for mobile, not just desktop layouts scaled down.
- Reusable sections and configurable content.
- Centralised design tokens and clear separation of content from layout.
- Accessible navigation, performance, SEO, and maintainable dependencies.
- Commercial licensing that is actually verified.

Avoid defaulting to generic SaaS styling. NSM's design direction favours editorial confidence, considered typography, strong photography, restrained motion, clean depth, and deliberate layouts. Do not add gratuitous animations, excessive rounded cards, purple gradients, unnecessary 3D effects, or decorative UI without a clear reason.

## Repository shortlist and intended use

### 1. AstroWind

- Repository: https://github.com/arthelokyo/astrowind
- Demo: https://astrowind.vercel.app/
- Example pages: https://astrowind.vercel.app/homes/saas, https://astrowind.vercel.app/services, https://astrowind.vercel.app/landing/lead-generation
- License: MIT (LICENSE.md inspected).
- Role: **Primary general-purpose foundation.**

Use AstroWind for:
- General business websites.
- Clinics and professional services.
- Service-business websites.
- Marketing and lead-generation landing pages.
- Content-heavy websites and blogs.
- Sites needing multiple homepage directions or common marketing sections.

Why it is useful:
- Broad widget/section collection.
- Reusable Astro components.
- Multiple page and landing-page patterns.
- Centralised configuration and SEO support.
- Responsive components and layouts.
- Good separation of layouts, widgets, pages, data, and assets.

Typical source areas include `src/components/widgets/`, `src/layouts/`, `src/pages/`, `src/data/`, and `src/assets/`.

Design caution:
- The default visual language is conventional modern SaaS/marketing: centred hero, feature grids, rounded components, and familiar pricing/testimonial sections.
- Do not ship the default look unchanged when a more distinctive design is required. Use its component architecture while changing typography, imagery, composition, spacing, and design tokens.

### 2. AEON / SPACE Agency

- Repository: https://github.com/lauroguedes/aeon-space-agency
- Demo: https://aeon-space-agency.vercel.app/
- Example pages: https://aeon-space-agency.vercel.app/missions/, https://aeon-space-agency.vercel.app/reports/, https://aeon-space-agency.vercel.app/news/
- License: `package.json` declares MIT, but an actual LICENSE file was not found during this review. **Do not treat commercial reuse as cleared until the author confirms the license or a valid LICENSE file is added.**
- Role: **Premium editorial/cinematic design reference; conditional code candidate after license confirmation.**

Use its design ideas for:
- Premium corporate and institutional websites.
- Editorial and research-led brands.
- Architecture, design, creative, and high-end service businesses.
- Case studies, project archives, news, reports, and other content collections.
- Image-led storytelling and distinctive full-bleed hero sections.

Why it is useful:
- Strong visual hierarchy and art direction.
- Dark navy and cream contrast, controlled accent colours, cinematic imagery.
- Structured page layouts for collection indexes and individual editorial entries.
- Markdown-driven content collections.
- Astro layouts for singleton pages, collection indexes, and editorial entries.
- Mobile navigation and reduced-motion support.

Typical source areas include `src/components/`, `src/content/`, `src/layouts/`, `src/pages/`, `src/data/`, and `src/styles/`.

Design/technical caution:
- The space theme is highly specific; do not copy its literal space imagery and orbital graphics into unrelated client sites.
- Motion and visual effects should be selectively simplified where they do not serve the brand.
- Verify licensing before copying or adapting code.

### 3. ScrewFast

- Repository: https://github.com/mearashadowfax/ScrewFast
- Demo: https://screwfast.uk/
- Example pages: https://screwfast.uk/products, https://screwfast.uk/services, https://screwfast.uk/blog
- License: MIT (LICENSE file inspected).
- Role: **Business/product website toolkit.**

Use ScrewFast for:
- Product and equipment businesses.
- Industrial and manufacturing companies.
- Construction and trade businesses.
- Service providers with multiple service lines.
- Product catalogues and product-detail pages.
- Websites requiring blog and documentation areas.

Why it is useful:
- Sections for landing pages, features, pricing, products, testimonials, and services.
- Product catalogue and detail-page patterns.
- Blog and documentation integration.
- Components organised by section and UI purpose.
- Responsive navigation and layout patterns.
- Useful internationalisation/documentation capabilities.

Typical source areas include `src/components/sections/`, `src/components/ui/`, `src/layouts/`, `src/pages/`, `src/content/`, and `src/data/`.

Design caution:
- The default yellow/cream/industrial identity is industry-specific.
- Its rounded and translucent UI should be restyled when the client needs a more editorial or understated look.
- Remove demo testimonials, ratings, and business statistics unless independently verified for the client.
- Review animation and scrolling dependencies before retaining them.

### 4. Tailcast

- Repository: https://github.com/matt765/Tailcast
- Demo: https://tailcast.vercel.app/
- License: MIT (license file inspected).
- Role: **Dark SaaS and technology specialist.**

Use Tailcast for:
- SaaS companies.
- Software products.
- Technology startups.
- Digital platforms and analytics products.
- Multi-page service businesses that suit a dark visual identity.

Pages supplied include home, about, services, blog, article, careers, contact, and 404.

Why it is useful:
- Clear multi-page starting point.
- Reusable hero, feature, pricing, testimonial, gallery, and FAQ sections.
- Centralised `Theme.css` design tokens.
- Responsive navigation with a dedicated mobile menu.
- Straightforward Astro and Tailwind structure.

Typical source areas include `src/components/`, `src/pages/`, `src/content/blog/`, and `src/styles/Theme.css`.

Design caution:
- Default style is dark SaaS with indigo/violet accents, rounded cards, and dashboard imagery.
- Do not use this style for every technology client; customise typography, accent colours, layout, and imagery.
- Replace sample testimonials and statistics with verified content.

### 5. Astro Bento Portfolio

- Repository: https://github.com/Ladvace/astro-bento-portfolio
- Demo: https://gianmarcocavallo.com/
- License: MIT (license file inspected).
- Role: **Creative portfolio and modular-layout inspiration.**

Use it for:
- Designers and creative professionals.
- Photographers and artists.
- Personal brands and portfolios.
- Case-study and project presentation.
- Experimental editorial landing pages.
- Select bento-grid and interactive-card components.

Why it is useful:
- Modular card-based composition.
- Responsive grid spans and card layouts.
- Theme variations.
- Portfolio, works, blog, and experimental pages.
- Strong inspiration for non-standard homepage composition.

Typical source areas include `src/components/Card/`, other focused card components, `src/layouts/`, `src/pages/`, and content/data directories.

Design caution:
- This is not the default foundation for ordinary business sites.
- Its dependency set includes several animation and interactive technologies, including Three.js, GSAP, Lenis, Motion, and Rive-related tooling.
- Do not import its full dependency stack for a simple client site.
- Selectively reuse layout ideas and components; remove 3D, sound, and motion where they do not improve the experience.

## Quick selection rules for agents

| Client/project type | First choice | Secondary reference |
|---|---|---|
| General business website | AstroWind | ScrewFast |
| Private medical clinic | AstroWind | AEON editorial direction |
| Professional services | AstroWind | AEON / SPACE |
| Industrial, construction, manufacturing | ScrewFast | AstroWind |
| Product catalogue | ScrewFast | AstroWind |
| SaaS / software / technology | Tailcast | AstroWind |
| Creative agency | AEON / SPACE (license permitting) | Astro Bento |
| Designer / photographer / artist portfolio | Astro Bento | AEON / SPACE |
| Premium corporate / institutional | AEON / SPACE (license permitting) | AstroWind |
| Blog / editorial / research archive | AEON / SPACE (license permitting) | AstroWind |
| Campaign / lead-generation landing page | AstroWind | ScrewFast |

These are starting recommendations, not rigid rules. Choose based on the client's audience, content, conversion goal, brand identity, and required functionality.

## Implementation rules for NSM agents

When asked to build a client website:

1. Read this document before choosing a foundation.
2. Identify the business type, audience, primary conversion, pages, content model, and required integrations.
3. Select the closest template foundation. Do not automatically choose AstroWind for every project.
4. Inspect the current upstream repository and its current license before copying code. Repository structure, versions, and licensing can change.
5. Prefer importing or adapting individual components and layouts over blindly cloning a full starter.
6. Keep client content, assets, and configuration separate from reusable components.
7. Define a client-specific theme configuration for colours, typography, logo, spacing, and imagery.
8. Build a distinct visual direction. Do not merely change the primary colour and logo.
9. Reorder, add, and remove sections to suit the client's actual content and conversion journey.
10. Make every page responsive. Check navigation, text wrapping, image crops, grids, forms, and CTAs at phone widths as well as desktop.
11. Respect reduced-motion preferences and avoid unnecessary animation libraries.
12. Replace all demo content. Never publish invented testimonials, ratings, client logos, case studies, or performance metrics.
13. Verify forms, booking, WhatsApp, analytics, SEO metadata, structured data, accessibility, and performance as applicable.
14. Preserve license notices and comply with the relevant license. Do not use AEON / SPACE code commercially until its license is confirmed.
15. Record the selected foundation, adapted components, license, and any upstream changes in the client project's documentation.

## Recommended long-term library architecture

Do not create 50 unrelated codebases. Build a shared template system with reusable components and distinct design systems.

Suggested organisation (adapt to the existing repository layout before implementing):

```text
website-templates/
  README.md
  TEMPLATE-REGISTRY.md
  foundations/
    astrowind/
    screwfast/
    tailcast/
    aeon-space/       # only after license confirmation
    astro-bento/
  families/
    professional-services/
    healthcare/
    real-estate/
    hospitality/
    creative/
    corporate/
    saas/
    ecommerce/
    landing-pages/
  components/
  design-systems/
  examples/
```

The five repositories above are research references, not yet vendored into these folders. Before copying code, inspect upstream versions, dependencies, licenses, and whether the code is worth maintaining locally.

Target approximately 50 distinct, high-quality templates across the families below. The numbers are planning targets, not completed templates:

| Family | Target |
|---|---:|
| Professional services | 8 |
| Medical and healthcare | 6 |
| Real estate and property | 6 |
| Hospitality and restaurants | 6 |
| Creative and portfolio | 6 |
| Corporate and institutional | 5 |
| SaaS and technology | 5 |
| Product and e-commerce | 4 |
| Campaign and landing pages | 4 |
| **Total** | **50** |

A template counts as distinct only when its layout, composition, typography, section sequence, and visual direction are meaningfully different—not merely a different colour scheme.

## Review limitations and confidence

The source structure, selected components, mobile breakpoints/navigation patterns, and license files described above were inspected during the 2026-12-26 review. Live demo URLs are provided for future visual review.

A dedicated browser-based mobile viewport test could not be completed during that review because the browser inspection service had insufficient credits. Mobile comments are therefore based on source-level responsive implementation, not a claim that every page and interaction was physically tested at 390 × 844.

Re-check upstream repositories before production use. Stars, popularity, or a polished demo do not guarantee code quality, accessibility, security, or commercial suitability.
