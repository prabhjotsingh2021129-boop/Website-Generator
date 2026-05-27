# Prabhjot's Local Site Generator (LocalBiz)

A React + Vite web app that lets you pick a local business type, enter business details, preview a full sample website, and download a standalone React project as a ZIP.

## Quick start

```bash
cd localbiz-site-generator   # or this repo root
npm install
npm run dev
```

Open http://localhost:5173

## npm scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the generator app |
| `npm run build` | Production build of the generator |
| `npm run preview` | Preview generator production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier format `src/**` |
| `npm run validate-templates` | Check all 9 template folders have required files |

## Using the generator

1. **Select business type** — 9 industry-specific templates (no generic fallback).
2. **Fill the form** — Basic info, contact, services, media, theme. Use **Load sample data** for a quick demo.
3. **Preview** — Live preview updates as you edit; use Refresh or open in a new tab.
4. **Download ZIP** — Extract, then in the generated project:

```bash
npm install
npm run dev
```

The downloaded site runs offline with no dependency on this generator.

## Business types

| ID | Template |
|----|----------|
| `salon` | Unisex salon |
| `doctor` | General physician |
| `dentist` | Dental clinic |
| `chemist` | Medical store / chemist |
| `laboratory` | Diagnostic lab |
| `departmental_store` | Departmental store |
| `shoes_store` | Footwear store |
| `beauty_salon` | Female beauty / bridal salon |
| `appliances_store` | Home appliances dealer |

## Adding a 10th business type

1. Add entry in `src/config/businessTypes.ts` and `src/types/siteConfig.ts`.
2. Add sample data in `src/data/sampleData.ts`.
3. Create `src/templates/<new_id>/` as a full Vite project (copy `chemist/` as reference).
4. Register lazy import in `src/templates/previewRegistry.tsx`.
5. Add `import.meta.glob` in `src/services/templateAssets.ts`.
6. Extend `TypeSpecificFields` and Zod schema if needed.
7. Run `npm run validate-templates`.

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [docs/zip-generation.md](./docs/zip-generation.md).

## Shared UI in ZIPs

`_shared` lives at `src/templates/_shared/`. On download, it is copied into each project as `src/shared/` (documented in zip-generation doc). Templates use the `@shared` alias.

## Footer credit

Checkbox **"Show 'Website by Prabhjot' in footer"** (default on) maps to `showPrabhjotCredit` in `siteConfig.json`.

## Tech stack

- **Generator:** React 18, Vite, TypeScript, MUI v6, React Hook Form, Zod, Zustand, React Router, JSZip, file-saver
- **Generated sites:** React 18, Vite, TypeScript, MUI, React Router

## Future (not in MVP)

- Export pre-built `dist/` ZIP
- Deploy notes (Netlify/Vercel)
- Hindi/Punjabi i18n
