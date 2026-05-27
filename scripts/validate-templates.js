/**
 * Optional: verifies each template folder has required files.
 * Full build per template requires npm install in each folder separately.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatesDir = path.join(__dirname, '..', 'src', 'templates');
const types = fs
  .readdirSync(templatesDir)
  .filter((d) => !d.startsWith('_') && d !== 'previewRegistry.tsx' && !d.includes('.'));

const required = ['package.json', 'vite.config.ts', 'index.html', 'src/main.tsx', 'src/App.tsx', 'src/data/siteConfig.json'];

let ok = true;
for (const type of types) {
  const dir = path.join(templatesDir, type);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const file of required) {
    const p = path.join(dir, file);
    if (!fs.existsSync(p)) {
      console.error(`[${type}] missing ${file}`);
      ok = false;
    }
  }
  if (ok) console.log(`✓ ${type}`);
}

process.exit(ok ? 0 : 1);
