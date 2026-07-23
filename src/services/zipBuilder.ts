import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { SiteConfig } from '@/types/siteConfig';
import { slugify } from '@/utils/slugify';
import {
  getTemplateFilesForConfig,
  getSharedSourceFiles,
  globPathToZipPathByTemplateRoot,
} from './templateAssets';
import type { AssetFile } from '@/state/useSiteStore';

const SKIP_PATTERNS = [/node_modules/, /\.DS_Store/];

function shouldSkip(path: string): boolean {
  return SKIP_PATTERNS.some((p) => p.test(path));
}

function injectHtmlMeta(html: string, config: SiteConfig): string {
  const desc = config.tagline || config.about.slice(0, 160);
  return html
    .replace(/\{\{SITE_TITLE\}\}/g, config.businessName)
    .replace(/\{\{SITE_DESCRIPTION\}\}/g, desc)
    .replace(/\{\{OG_TITLE\}\}/g, config.businessName)
    .replace(/\{\{OG_DESCRIPTION\}\}/g, desc);
}

function rewriteSharedImports(content: string): string {
  return content;
}

export interface ZipBuildOptions {
  config: SiteConfig;
  assets: AssetFile[];
}

export function getZipFileTree(config: SiteConfig): string[] {
  const templateSelection = getTemplateFilesForConfig(config);
  const templateFiles = templateSelection.files;
  const sharedFiles = getSharedSourceFiles();
  const paths: string[] = [];
  const templateRoot = templateSelection.templateRoot;

  Object.keys(templateFiles).forEach((key) => {
    const p = globPathToZipPathByTemplateRoot(key, templateRoot);
    if (p && !shouldSkip(p)) paths.push(p);
  });
  Object.keys(sharedFiles).forEach((key) => {
    const p = globPathToZipPathByTemplateRoot(key, templateRoot);
    if (p && !shouldSkip(p)) paths.push(p);
  });
  paths.push('src/data/siteConfig.json');
  paths.push('public/assets/');
  paths.sort();
  return [...new Set(paths)];
}

export async function buildAndDownloadZip({ config, assets }: ZipBuildOptions): Promise<void> {
  const type = config.businessType;
  const { files: templateFiles, templateRoot } = getTemplateFilesForConfig(config);
  const sharedFiles = getSharedSourceFiles();
  const zip = new JSZip();
  const root = zip.folder(`${slugify(config.businessName)}-site`)!;

  const configForZip: SiteConfig = { ...config };

  for (const [globKey, content] of Object.entries(templateFiles)) {
    const zipPath = globPathToZipPathByTemplateRoot(globKey, templateRoot);
    if (!zipPath || shouldSkip(zipPath)) continue;

    let fileContent = content;
    if (zipPath === 'index.html') {
      fileContent = injectHtmlMeta(fileContent, config);
    }
    if (zipPath === 'package.json') {
      const pkg = JSON.parse(fileContent) as { name: string };
      pkg.name = slugify(config.businessName);
      fileContent = JSON.stringify(pkg, null, 2);
    }
    if (zipPath.endsWith('.tsx') || zipPath.endsWith('.ts')) {
      fileContent = rewriteSharedImports(fileContent);
      fileContent = fileContent.replace(/path\.resolve\(__dirname, '\.\.\/(?:\.\.\/)?_shared'\)/g, "path.resolve(__dirname, './src/shared')");
      fileContent = fileContent.replace(
        /'\.\.\/(?:\.\.\/)?_shared'/g,
        "'./src/shared'",
      );
    }
    root.file(zipPath, fileContent);
  }

  for (const [globKey, content] of Object.entries(sharedFiles)) {
    const zipPath = globPathToZipPathByTemplateRoot(globKey, templateRoot);
    if (!zipPath || shouldSkip(zipPath)) continue;
    root.file(zipPath, content);
  }

  const assetsFolder = root.folder('public/assets')!;
  for (const asset of assets) {
    const buffer = await asset.file.arrayBuffer();
    const filename = asset.zipPath.split('/').pop()!;
    assetsFolder.file(filename, buffer);
    if (asset.configField === 'logoUrl') configForZip.logoUrl = `/assets/${filename}`;
    if (asset.configField === 'heroImageUrl') configForZip.heroImageUrl = `/assets/${filename}`;
    if (asset.configField.startsWith('galleryImages.')) {
      const idx = parseInt(asset.configField.split('.')[1] ?? '0', 10);
      if (!configForZip.galleryImages) configForZip.galleryImages = [];
      configForZip.galleryImages[idx] = `/assets/${filename}`;
    }
    if (asset.configField.startsWith('services.')) {
      const idx = parseInt(asset.configField.split('.')[1] ?? '0', 10);
      if (configForZip.services[idx]) {
        configForZip.services[idx].image = `/assets/${filename}`;
      }
    }
  }

  configForZip.galleryImages = configForZip.galleryImages?.filter(Boolean);

  root.file('src/data/siteConfig.json', JSON.stringify(configForZip, null, 2));

  const viteConfig = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, './src/shared'),
    },
  },
});
`;
  root.file('vite.config.ts', viteConfig);

  const blob = await zip.generateAsync({ type: 'blob' });
  const filename = `${type}-${slugify(config.businessName)}.zip`;
  saveAs(blob, filename);
}
