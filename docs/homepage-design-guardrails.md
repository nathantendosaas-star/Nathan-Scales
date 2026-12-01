# Homepage Redesign — Design Guardrails

## Scope
This phase redesigns `src/pages/HomePage.tsx` only. Supporting pages, shared navigation, footer, project intake modal, and global design tokens remain unchanged until the homepage is reviewed.

## Brand decisions
- Blackstone: `#212529` — primary structural color.
- Frozen: `#A0BDDB` — selective secondary color.
- Nitro Orange: `#FB5607` — restrained action and emphasis color.
- Supporting neutrals: warm off-white and grey for legibility and visual rhythm.
- Existing project type system: Syne display with Plus Jakarta Sans body. Retain it for continuity; do not add font downloads or font libraries in this phase.

## Experience objective
The homepage is a conversion-led landing page and capability showcase. Visitors should understand the agency's offer quickly, see credible demonstrations of its work, explore further, and have clear opportunities to start a project.

## Visual principles
1. Use editorial hierarchy, asymmetric composition, and intentional negative space.
2. Make each section visually distinct while keeping a coherent design language.
3. Show capabilities through interface demonstrations and concrete descriptions, not generic feature-card grids.
4. Use large, purposeful visual compositions instead of enclosing every element in a rounded card.
5. Keep typography expressive but readable, with deliberate line breaks and restrained labels.
6. Use motion sparingly; transitions should clarify sequence and depth, not decorate every element.
7. Prioritize mobile usability, responsive layouts, reduced-motion preferences, and low-bandwidth performance.
8. Keep the primary CTA visible in the hero and repeat it at meaningful decision points.

## Explicit anti-patterns
- No repeated three-card feature/service grids.
- No glowing green status dots or fabricated live-system states.
- No decorative double slashes, arbitrary terminal chrome, or fake technical readouts.
- No generic gradient blobs, neon glows, or gradient headline text.
- No emoji icons or arbitrary icon collections.
- No repeated pill badges for ordinary content.
- No excessive rounded cards, borders, shadows, or identical section templates.
- No generic AI marketing copy or unsupported client/result claims.
- No heavy video/WebGL background that harms mobile performance.

## Content integrity
- Distinguish interface illustrations and workflow concepts from live client systems.
- Do not imply client outcomes, production status, or measured results unless verified.
- Keep service descriptions commercially understandable to businesses in Uganda and international markets.

## Review checklist
- Does the first screen establish a clear offer, strong visual hook, and obvious CTA?
- Do the sections feel composed rather than generated from one template?
- Are the three services distinct in their visual and verbal treatment?
- Does the work showcase demonstrate real capabilities without inventing proof?
- Are navigation and project-intake interactions preserved?
- Does the layout work on narrow mobile screens without horizontal overflow?
- Are contrast, focus states, and reduced-motion behavior respected?
