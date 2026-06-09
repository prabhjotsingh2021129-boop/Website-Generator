import { PremiumContentLayout } from '@/components/layout/PremiumContentLayout';

export function HelpCenterPage() {
  return (
    <PremiumContentLayout 
      title="Help Center" 
      subtitle="Find answers, guides, and support for your journey."
    >
      <h3>Getting Started</h3>
      <p>Welcome to SiteGen Pro! To generate your first website, simply navigate to the homepage, enter your business name, and click "Start". Our AI will guide you through selecting a template and customizing your content.</p>
      
      <h3>Managing Your Websites</h3>
      <p>All generated websites are saved to your Dashboard. From there, you can download the source code as a ZIP file, preview the live site, or make further edits using our intuitive visual builder.</p>

      <h3>Deploying Your Site</h3>
      <p>The downloaded ZIP file contains a standard React application. You can deploy it to any modern hosting provider (Vercel, Netlify, Cloudflare Pages) by simply uploading the folder or linking your GitHub repository.</p>

      <h3>Frequently Asked Questions</h3>
      <ul>
        <li><strong>Can I use my own domain name?</strong> Yes! Since you fully own the exported code, you can host it anywhere and attach your custom domain.</li>
        <li><strong>Do I need to know how to code?</strong> Not at all. Our engine handles all the complex coding behind the scenes. However, if you are a developer, the exported code is clean and fully customizable.</li>
        <li><strong>How do I change the color scheme?</strong> Inside the visual builder, click on the "Theme" tab on the right sidebar to adjust primary and secondary colors globally.</li>
      </ul>

      <h3>Still need help?</h3>
      <p>If you can't find what you're looking for, feel free to reach out to our support team through the Contact page. We typically respond within 24 hours.</p>
    </PremiumContentLayout>
  );
}
