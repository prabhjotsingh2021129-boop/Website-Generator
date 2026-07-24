import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { MyWebsitesPage } from './features/dashboard/MyWebsitesPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { AdminRoute } from './features/auth/AdminRoute';
import { CreateProjectPage } from './pages/CreateProjectPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { ApiStatusPage } from './pages/ApiStatusPage';
import { PublicProjectPage } from './pages/PublicProjectPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <Routes>
      <Route path="/preview/:businessType" element={<PreviewPage />} />
      <Route path="/preview/:projectType/:id" element={<PreviewPage />} />
      <Route path="/site/:slug" element={<PublicProjectPage />} />
      <Route path="/project/:slug" element={<PublicProjectPage />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-project" element={<CreateProjectPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:projectType" element={<TemplatesPage />} />
        <Route path="/build" element={<BuilderPage />} />
        <Route path="/build/:businessType" element={<BuilderPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/help" element={<HelpCenterPage />} />
        <Route path="/docs" element={<DocumentationPage />} />
        <Route path="/api-status" element={<ApiStatusPage />} />
        <Route
          path="/dashboard/my-websites"
          element={
            <ProtectedRoute>
              <MyWebsitesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/my-projects"
          element={
            <ProtectedRoute>
              <MyWebsitesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

