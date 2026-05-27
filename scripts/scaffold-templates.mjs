import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'src', 'templates');

const types = [
  'salon',
  'doctor',
  'dentist',
  'laboratory',
  'departmental_store',
  'shoes_store',
  'beauty_salon',
  'appliances_store',
];

const packageJson = (name) => ({
  name: `${name}-site`,
  private: true,
  version: '1.0.0',
  type: 'module',
  scripts: { dev: 'vite', build: 'tsc -b && vite build', preview: 'vite preview' },
  dependencies: {
    '@emotion/react': '^11.13.5',
    '@emotion/styled': '^11.13.5',
    '@mui/icons-material': '^6.1.9',
    '@mui/material': '^6.1.9',
    react: '^18.3.1',
    'react-dom': '^18.3.1',
    'react-router-dom': '^6.28.0',
  },
  devDependencies: {
    '@types/react': '^18.3.12',
    '@types/react-dom': '^18.3.1',
    '@vitejs/plugin-react': '^4.3.4',
    typescript: '~5.6.3',
    vite: '^5.4.11',
  },
});

const viteConfig = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../_shared'),
    },
  },
});
`;

const tsconfig = `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "resolveJsonModule": true,
    "baseUrl": ".",
    "paths": { "@shared/*": ["src/shared/*"] }
  },
  "include": ["src"]
}
`;

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{SITE_TITLE}}</title>
    <meta name="description" content="{{SITE_DESCRIPTION}}" />
    <meta property="og:title" content="{{OG_TITLE}}" />
    <meta property="og:description" content="{{OG_DESCRIPTION}}" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

const mainTsx = `import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import App from './App';
import siteConfig from './data/siteConfig.json';
import type { SiteConfig } from '@shared/types/siteConfig';
import { SiteConfigProvider } from '@shared/context/SiteConfigContext';
import { createSiteTheme } from '@shared/theme/createSiteTheme';

const config = siteConfig as SiteConfig;
const theme = createSiteTheme(config);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SiteConfigProvider config={config}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </SiteConfigProvider>
  </React.StrictMode>,
);
`;

for (const type of types) {
  const dir = path.join(root, type);
  fs.mkdirSync(path.join(dir, 'src', 'data'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'src', 'components'), { recursive: true });

  if (!fs.existsSync(path.join(dir, 'package.json'))) {
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify(packageJson(type), null, 2));
    fs.writeFileSync(path.join(dir, 'vite.config.ts'), viteConfig);
    fs.writeFileSync(path.join(dir, 'tsconfig.json'), tsconfig);
    fs.writeFileSync(path.join(dir, 'index.html'), indexHtml);
    fs.writeFileSync(path.join(dir, 'src', 'main.tsx'), mainTsx);
  }
}

console.log('Scaffolded base files for', types.join(', '));
