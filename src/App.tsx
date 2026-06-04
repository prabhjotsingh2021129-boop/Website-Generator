import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { MyWebsitesPage } from './features/dashboard/MyWebsitesPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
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
  );
}
