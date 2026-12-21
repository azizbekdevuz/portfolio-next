# Azizbek Arzikulov · Engineering Portfolio

Personal full-stack engineering portfolio built with Next.js, TypeScript, and React. The site uses a Seoul Metro-inspired journey to present shipped projects, engineering decisions, professional experience, and contact information in English, Korean, and Uzbek.

[Visit the portfolio](https://portfolio-next-silk-two.vercel.app) · [GitHub](https://github.com/azizbekdevuz) · [LinkedIn](https://www.linkedin.com/in/azizbek-arzikulov/)

## Experience

- **Project network:** six selected projects appear as stations on three interconnected lines representing product systems, data and real time, and applied AI and tools. Visitors can filter lines, select stations, or step through projects.
- **Case studies:** nine project pages show localized walkthroughs, captured interfaces, verifiable highlights, architecture and data relationships where available, implementation decisions, and source links.
- **Career:** a chronological service diagram shows actual role dates and overlaps, with links to associated projects.
- **Contact:** interactive 3D fare gates provide email, GitHub, and LinkedIn links. Visitors can copy the email address and download English or Korean résumés.
- **Journey:** scroll-driven CSS 3D tunnel transitions connect the sections. A sticky route indicator tracks progress, and optional subway sound can be enabled from the map. Reduced-motion settings are respected.

## Getting started

### Requirements

- Node.js 24.x LTS, as declared in [package.json](package.json)
- npm

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to a supported locale. Visit `/en`, `/ko`, or `/uz` directly to choose a language.

The redesigned portfolio requires no environment variables, database, or EmailJS credentials. Contact opens the visitor's email client through a mailto link, and the evidence galleries load local assets. The [environment example](.env.example) documents optional configuration for legacy contact components that remain in the repository.

### Quality checks

```bash
npm run lint
npm run tsc
npm run build
```

To preview the production build:

```bash
npm run start
```

Use `npm run format` when intentionally formatting the project. Review the resulting diff before committing broad formatting changes.

## Architecture

| Area | Implementation |
| --- | --- |
| Runtime and framework | Node.js 24.x LTS, Next.js 15 App Router, React 18, TypeScript |
| Current UI | Native CSS in `src/app/transit.css`, `station-sections.css`, and `case-study.css`; Lucide icons; self-hosted Space Grotesk |
| Motion | CSS transforms and perspective, SVG map paths and train animation, viewport-aware scheduling with IntersectionObserver and requestAnimationFrame |
| Images and audio | Responsive local WebP photography and evidence captures; Next.js Image for project previews; optional locally served MP3 clips |
| Routing and localization | Next.js middleware, typed locale configuration, localized content and component labels |
| Analytics | Vercel Analytics and Speed Insights mounted in the root layout |

The root layout imports the three transit stylesheets and supplies the document language. The localized homepage and case-study route render content from typed modules on the server. Client components own interactions such as the project map, sound controls, career selection, journey progress, clipboard, and image gallery dialogs. The current route tree does not mount the earlier cockpit, theme, device-shell, or message-provider stack; those implementations remain in the repository for reference.

### Source layout

```text
src/app/
  layout.tsx                        Root HTML, analytics, and transit styles
  [locale]/layout.tsx               Locale validation and localized metadata
  [locale]/page.tsx                 Subway-themed portfolio
  [locale]/work/[slug]/page.tsx     Project case studies and metadata
  api/live-embed-check/route.ts     Existing framing-policy check endpoint
  icon.svg                          AA monogram/favicon
src/components/transit/             Header, map, journey, career, contact, galleries
src/content/
  transit.ts                        Core projects, lines, career, identity, contact
  additional-projects.ts            Additional projects and combined project list
  case-evidence.ts                   Localized highlights and screenshot captions
  case-systems.ts                    Architecture and entity relationship models
  site.ts                            Canonical site URL
src/i18n/                           Supported locales and language negotiation
src/middleware.ts                   Locale routing, preference and cache behavior
public/transit/                     Train photography, optional sound and attribution
public/work/                        Case-study artwork and captured evidence
public/downloads/                   Public résumé PDFs
public/fonts/                       Self-hosted typeface and its license
```

Tailwind, Framer Motion, EmailJS, and legacy content/message modules remain installed or present for the earlier interface. The current transit route uses its own native CSS and content system.

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Redirects to the saved or negotiated locale |
| `/{locale}` | Homepage, project map, career, and contact |
| `/{locale}#work`, `#more-work`, `#experience`, `#contact` | Direct section navigation |
| `/{locale}/work/{slug}` | Project walkthrough and engineering evidence |
| `/api/live-embed-check?url=...` | Existing JSON framing-policy heuristic, with optional `origin` parameter |

The three locales and nine project slugs are enumerated through App Router static parameters. The homepage and case-study route provide localized metadata and canonical/language alternate links. Unknown case-study slugs return a not-found response. The existing embed-check API is retained for the earlier preview UI; the redesigned case-study routes present local captures and external links.

The embed-check endpoint accepts an absolute HTTP(S) URL in the `url` query parameter and optionally the embedder's `origin`. It returns a JSON object containing `embeddable` (`true`, `false`, or `null`) and a `reason` string. Missing or invalid URLs return HTTP 400. The result is a framing-header heuristic, so it does not guarantee successful embedding.

### Localization

Supported locales are `en` (English), `ko` (Korean), and `uz` (Uzbek), with English as the default.

- A visit to `/` uses the valid `PORTFOLIO_LOCALE` cookie, then Accept-Language negotiation, then the English fallback. The redirect is private and uncached.
- Language links navigate to the corresponding homepage or case-study path with `?language={locale}`. Middleware saves the explicitly chosen locale for one year and redirects to the clean URL.
- Locale-prefixed requests receive the `x-next-locale` request header used for the root document's `lang` attribute.
- New content uses the `Localized` type and `l(en, ko, uz)` helper in `src/content/transit.ts`. Keep project names, translation labels, captions, and technical identifiers aligned across all three languages.

### Case studies

| Project | Slug | Focus |
| --- | --- | --- |
| Trainium | `trainium` | Localized commerce, checkout, inventory, administration |
| DispatchYou | `dispatchyou` | Client site redesign and enquiry assistant |
| CV Import | `cv-import` | DOCX import, discrepancy review, controlled publication |
| LatchOps | `latchops` | Git recovery review, approval, isolated execution and verification |
| Rumi AI | `rumi-ai` | Multilingual streaming chat and RTL interface |
| Fishlinic | `fishlinic` | Real-time aquarium telemetry |
| PatchPilot | `patchpilot` | UI bug recording, review, browser testing and proposed fixes |
| ProofBoard | `proofboard` | Community question and answer workflows |
| Nestar | `nestar` | NestJS property listings backend, GraphQL and MongoDB |

Project facts, screenshots, captions, and architecture models are maintained in `src/content/`. Evidence reflects the documented implementation, including isolated runs and locally seeded data where indicated. A screenshot or source-linked highlight should identify its provenance without implying that a historical, demo, or backend-dependent feature is currently available in production.

For example, LatchOps includes captured approval, isolated-run, and verification workflows. ProofBoard contains local seeded category and question/answer screens alongside its archived public interface. Nestar presents source-derived backend diagrams and selected GraphQL operations.

### Performance and accessibility

- Responsive train photography uses precomputed WebP derivatives and an explicit responsive source set. Project imagery uses Next.js Image with defined aspect ratios and sizes.
- The map pauses train animation when it is outside the viewport. Tunnel camera transforms update only when visible and motion is enabled.
- The sound control starts muted for new visitors, stores local preference, and pauses playback while the document is hidden.
- Keyboard navigation, visible focus, semantic controls, localized accessible names, and native gallery dialogs support interaction without relying on pointer gestures.

The site should be tested at desktop, 390px/360px, and 320px mobile widths, with normal and reduced motion, in all three languages. See [CONTRIBUTING.md](CONTRIBUTING.md) for the regression checklist.

## Deployment

Build and run as a standard Next.js application, for example on Vercel. The production configuration includes image optimization (WebP and AVIF), compression, CSS and package import optimization, and disabled browser production source maps.

Vercel uses the Node.js 24.x runtime declared in `package.json` for builds and Node.js functions.

Set the canonical site URL in `src/content/site.ts` if the production domain changes. Supply only environment variables required for features you explicitly enable. Review media rights before publishing optional audio; the available licenses and provenance are listed in [transit media attribution](public/transit/ATTRIBUTION.md).

## Contributing and license

- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [MIT license](LICENSE) for repository code. Third-party media and typefaces retain their respective licenses and attribution.

This is a personal engineering portfolio maintained on a best-effort basis.
