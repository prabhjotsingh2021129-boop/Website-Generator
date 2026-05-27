# Architecture

## Overview

```
┌─────────────────────────────────────────────────────────────┐
│  Generator App (Vite SPA)                                   │
│  ┌──────────┐  ┌────────────┐  ┌─────────────────────────┐  │
│  │ Zustand  │  │ RHF + Zod  │  │ TemplatePreview         │  │
│  │ store    │──│ form       │──│ (lazy import template   │  │
│  │          │  │            │  │  App + SiteConfigProvider)│
│  └──────────┘  └────────────┘  └─────────────────────────┘  │
│         │                              ▲                    │
│         └──────── siteConfig ──────────┘                    │
│         │                                                   │
│         ▼                                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ zipBuilder: glob template + _shared → JSZip → save   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  Downloaded ZIP (standalone Vite React project)             │
│  src/data/siteConfig.json  +  src/shared/*  +  template src │
└─────────────────────────────────────────────────────────────┘
```

## Repository layout

```
src/
  components/     # Generator UI (form, preview, download)
  config/         # businessTypes.ts
  schemas/        # Zod validation
  state/          # Zustand
  services/       # zipBuilder, templateAssets (glob)
  templates/
    _shared/      # Copied into each ZIP as src/shared/
    chemist/      # Full Vite project per business type
    salon/
    ...
```

## Preview pipeline

1. User edits form → Zustand `config` updates (debounced via `watch` subscription).
2. `PreviewPanel` renders `TemplatePreview` with current `SiteConfig`.
3. `TemplatePreview` wraps the template `App` in `SiteConfigProvider` + MUI `ThemeProvider` (`createSiteTheme`).
4. Generator Vite aliases `@shared` → `templates/_shared` so templates resolve the same paths as in development.
5. `/preview/:businessType` route opens full-page preview (uses store config or sample data).

## ZIP pipeline

See [docs/zip-generation.md](./docs/zip-generation.md).

Summary:

1. Normalize form → `SiteConfig`.
2. `import.meta.glob` loads all files for selected template + `_shared` as raw strings.
3. Inject `siteConfig.json`, HTML meta placeholders, `package.json` name slug.
4. Copy uploaded images to `public/assets/`.
5. Overwrite `vite.config.ts` alias to `./src/shared` for standalone use.
6. Browser download via `file-saver`.

## Data model

Single `SiteConfig` interface (`src/types/siteConfig.ts`). Type-specific fields use `templateMeta` (chemist delivery flags, lab test packages, etc.).

## No backend

All state is client-side. No API keys or env secrets required for MVP.
