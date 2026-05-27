# ZIP generation

## Flow

1. User clicks **Download source code (ZIP)**.
2. `siteFormSchema` validates current config.
3. `buildAndDownloadZip()` in `src/services/zipBuilder.ts` runs.

## File sources

At build time, Vite bundles template files via eager globs in `src/services/templateAssets.ts`:

- `../templates/<businessType>/**/*` — template-specific Vite project
- `../templates/_shared/**/*` — shared components, theme, types

Each glob entry is mapped to a ZIP path:

| Source | ZIP path |
|--------|----------|
| `templates/chemist/index.html` | `index.html` |
| `templates/chemist/src/...` | `src/...` |
| `templates/_shared/components/...` | `src/shared/components/...` |

## Injections

| Target | Action |
|--------|--------|
| `src/data/siteConfig.json` | Replaced with user JSON; image paths point to `/assets/...` |
| `index.html` | `{{SITE_TITLE}}`, `{{SITE_DESCRIPTION}}`, OG tags |
| `package.json` | `name` set to slugified business name |
| `vite.config.ts` | Written with `@shared` → `./src/shared` |
| `public/assets/*` | User uploads (logo, hero, gallery) |

## Images

- **Preview:** `URL.createObjectURL` for instant display.
- **ZIP:** `ArrayBuffer` from `File` → `public/assets/<filename>`; config stores `/assets/<filename>`.

## Output filename

`{businessType}-{business-name-slug}.zip`

Root folder inside ZIP: `{business-name-slug}-site/`

## Verify downloaded project

```bash
unzip chemist-city-care-chemist.zip
cd city-care-chemist-site
npm install
npm run dev
```

Site should show entered text, colors, and uploaded images with no generator dependency.

## Adding a template to ZIP export

1. Add folder under `src/templates/<id>/`.
2. Register glob in `templateAssets.ts`.
3. Ensure `getZipFileTree` and `globPathToZipPath` handle the new id (automatic if glob is registered).
