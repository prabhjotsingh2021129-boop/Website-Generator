import { PremiumContentLayout } from '@/components/layout/PremiumContentLayout';

export function PrivacyPolicyPage() {
  return (
    <PremiumContentLayout 
      title="Privacy Policy" 
      subtitle="How we collect, use, and protect your data."
      lastUpdated="June 8, 2026"
    >
      <h3>1. Information We Collect</h3>
      <p>We collect information you provide directly to us when you create an account, use our services, or communicate with us. This may include your name, email address, payment information, and any business details you input to generate websites.</p>
      
      <h3>2. How We Use Your Information</h3>
      <p>We use the information we collect to provide, maintain, and improve our services, to process transactions, and to communicate with you about your account and our products. We do not sell your personal data to third parties.</p>

      <h3>3. Data Storage and Security</h3>
      <p>Your generated websites and associated data are stored securely using industry-standard encryption. We employ strict access controls and regular security audits to ensure your business data remains protected at all times.</p>

      <h3>4. Cookies and Tracking</h3>
      <p>We use cookies and similar tracking technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>

      <h3>5. Your Data Rights</h3>
      <p>You have the right to access, update, or delete the personal information we hold about you. You can manage your data preferences directly from your account settings or by contacting our support team.</p>
      
      <h3>6. Contact Us</h3>
      <p>If you have any questions about this Privacy Policy, please contact us at privacy@sitegen.pro.</p>
    </PremiumContentLayout>
  );
}
