import React from 'react';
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
