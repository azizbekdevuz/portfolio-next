# Contributing

This repository is the personal engineering portfolio of Azizbek Arzikulov. Contributions should be focused, accurate, and easy to review.

## Before making changes

- Discuss non-trivial behavior, design, or architecture changes in an issue before implementation.
- Branch from the relevant target and keep commits cohesive. Use concise Conventional Commit subjects, such as `fix(i18n): preserve the selected locale on case-study navigation`.
- Follow the current transit implementation in `src/components/transit/`, the App Router pages, and the native CSS files. Keep reusable behavior in focused components and preserve the current server/client boundaries.
- Match the existing visual system and accessible interaction patterns. Give interactive controls usable keyboard and touch targets, visible focus, and descriptive names. Honor `prefers-reduced-motion` and avoid unnecessary continuous animations or dependencies.
- Check localized text in English, Korean, and Uzbek. Current strings live in the typed `src/content/` modules and component-local label maps. Use the `Localized` type and `l(en, ko, uz)` helper for shared localized data.

## Development and checks

Use Node.js 24.x LTS and install the dependencies from the lockfile.

```bash
npm ci
npm run dev
```

Before opening a pull request:

```bash
npm run lint
npm run tsc
npm run build
```

Document any environment-specific failure explicitly. When a change affects browser behavior, validate the production build with `npm run start` as well as the dev server.

### Browser regression checklist

- Open `/en`, `/ko`, and `/uz` on desktop and at narrow mobile widths (390px, 360px, and 320px).
- Switch languages on the homepage and a case-study route. Confirm the corresponding path, document language, saved preference, and clean URL.
- Select stations and line filters, inspect the project summary, follow case-study links, and navigate the nine projects.
- Check gallery thumbnails, previous/next controls, fullscreen dialog, Escape and arrow-key behavior, and readable captions.
- Verify career track selection and links, journey progress and transfer links, and contact gates, clipboard feedback, and résumé downloads.
- Exercise normal and reduced-motion modes. Confirm that the map pauses offscreen, tunnel passages remain usable, and subway sound is opt-in for new visitors.
- Check horizontal overflow, keyboard focus, responsive images, and loading or layout regressions. Report lab performance results with device, viewport, and test context.

## Updating portfolio content

| Change | Source of truth |
| --- | --- |
| Identity, contact, project lines, featured projects, career | `src/content/transit.ts` |
| Additional projects | `src/content/additional-projects.ts` |
| Walkthrough captures and highlights | `src/content/case-evidence.ts` |
| Architecture and entity relationships | `src/content/case-systems.ts` |
| Canonical production URL | `src/content/site.ts` |
| Résumé files | `public/downloads/` |
| Case screenshots | `public/work/` and `public/work/evidence/` |

Keep facts, dates, metrics, affiliations, and personal contributions verifiable. Link source evidence where available. Record whether evidence comes from a live environment, a local run, demo data, test mode, or an archived capture. Do not expose private data, credentials, or customer information in screenshots.

Use appropriately sized optimized images, meaningful localized captions, and accurate alt text. Document third-party media origins, licenses, and modifications in [public/transit/ATTRIBUTION.md](public/transit/ATTRIBUTION.md) or an appropriate accompanying attribution record.

## Pull requests

Use the [pull request template](.github/pull_request_template.md). Describe the change, motivation, actual verification performed, and any remaining limitations. Include before/after screenshots for material visual changes where practical. Keep unrelated changes out of the PR.

For security vulnerabilities, use the private reporting process in [SECURITY.md](SECURITY.md). For other questions, open a focused GitHub issue or discussion when enabled.
