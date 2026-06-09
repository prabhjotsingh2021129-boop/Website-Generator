import { Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { ApiStatusPage } from './pages/ApiStatusPage';
import { MyWebsitesPage } from './features/dashboard/MyWebsitesPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/help" element={<HelpCenterPage />} />
        <Route path="/docs" element={<DocumentationPage />} />
        <Route path="/status" element={<ApiStatusPage />} />
        
        <Route path="/build" element={<BuilderPage />} />
        <Route path="/build/:businessType" element={<BuilderPage />} />
        <Route path="/preview/:businessType" element={<PreviewPage />} />
        <Route
          path="/dashboard/my-websites"
          element={
            <ProtectedRoute>
              <MyWebsitesPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
    </>
  );
}
