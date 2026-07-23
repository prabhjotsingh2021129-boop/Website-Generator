import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { MyWebsitesPage } from './features/dashboard/MyWebsitesPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { CreateProjectPage } from './pages/CreateProjectPage';

export default function App() {
  return (
    <Routes>
      <Route path="/preview/:businessType" element={<PreviewPage />} />
      <Route path="/preview/:projectType/:id" element={<PreviewPage />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-project" element={<CreateProjectPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:projectType" element={<TemplatesPage />} />
        <Route path="/build" element={<BuilderPage />} />
        <Route path="/build/:businessType" element={<BuilderPage />} />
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
