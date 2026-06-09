import { PremiumContentLayout } from '@/components/layout/PremiumContentLayout';

export function TermsPage() {
  return (
    <PremiumContentLayout 
      title="Terms of Service" 
      subtitle="The rules and guidelines for using SiteGen Pro."
      lastUpdated="June 8, 2026"
    >
      <h3>1. Acceptance of Terms</h3>
      <p>By accessing or using the SiteGen Pro service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.</p>
      
      <h3>2. Use License</h3>
      <p>We grant you a personal, non-exclusive, non-transferable license to use the generated websites for your own business or your clients' businesses. You may not resell the SiteGen platform itself or its source code.</p>

      <h3>3. User Content</h3>
      <p>You retain all rights to the text, images, and other content you upload or input into our builder. You grant us a license to use, store, and process this content solely for the purpose of generating your websites.</p>

      <h3>4. Prohibited Uses</h3>
      <ul>
        <li>Generating websites that contain illegal, offensive, or harmful content.</li>
        <li>Attempting to reverse engineer or scrape the SiteGen AI engine.</li>
        <li>Using the service for unauthorized mass generation of spam domains.</li>
      </ul>

      <h3>5. Disclaimer of Warranties</h3>
      <p>The service is provided "as is" and "as available". We do not warrant that the service will be uninterrupted, secure, or error-free. We disclaim all warranties, express or implied.</p>

      <h3>6. Limitation of Liability</h3>
      <p>In no event shall SiteGen Pro or its suppliers be liable for any damages arising out of the use or inability to use the service, even if we have been notified orally or in writing of the possibility of such damage.</p>
    </PremiumContentLayout>
  );
}
