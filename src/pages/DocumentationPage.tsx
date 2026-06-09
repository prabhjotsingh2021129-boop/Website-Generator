import { PremiumContentLayout } from '@/components/layout/PremiumContentLayout';
import { Box, Typography } from '@mui/material';

export function DocumentationPage() {
  return (
    <PremiumContentLayout 
      title="Developer Documentation" 
      subtitle="Deep dive into the architecture, exported code, and customization."
    >
      <h3>Architecture Overview</h3>
      <p>SiteGen Pro exports your generated websites as standard React applications using Vite. The architecture relies on functional components, React Hooks, and Material UI for styling, ensuring a robust and modern foundation.</p>
      
      <h3>Exported Code Structure</h3>
      <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2, mb: 3, fontFamily: 'monospace', fontSize: '0.875rem' }}>
        src/<br/>
        ├── components/<br/>
        │   ├── layout/<br/>
        │   └── sections/<br/>
        ├── theme/<br/>
        │   └── index.ts<br/>
        ├── App.tsx<br/>
        └── main.tsx
      </Box>

      <h3>Customizing the Theme</h3>
      <p>The exported application uses Material UI's theming engine. To modify global styles, typography, or color palettes, locate the <code>src/theme/index.ts</code> file in your exported project. Changes made here will automatically propagate across all components.</p>

      <h3>Adding New Sections</h3>
      <p>Each visual section of your website (Hero, Services, Contact) is isolated into its own component inside the <code>src/components/sections/</code> directory. You can easily duplicate these files or create new ones to extend your website's functionality.</p>

      <h3>Deployment Guides</h3>
      <ul>
        <li><strong>Vercel:</strong> Import the project from Git, select "Vite" as the framework, and click Deploy.</li>
        <li><strong>Netlify:</strong> Drag and drop your project folder, or link your repository. The build command is <code>npm run build</code> and the publish directory is <code>dist</code>.</li>
      </ul>
    </PremiumContentLayout>
  );
}
