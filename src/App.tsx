import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import HomePage from './pages/HomePage';
import MissionPage from './pages/MissionPage';
import ProjectsPage from './pages/ProjectsPage';
import DonatePage from './pages/DonatePage';
import AnbiPage from './pages/AnbiPage';
import ContactPage from './pages/ContactPage';
import { GezinSponsorenPage, WeeskindSponsorenPage } from './pages/SponsorshipPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <>
      <ScrollManager />
      <Layout heroOverlay={isHome}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/missie" element={<MissionPage />} />
          <Route path="/projecten" element={<ProjectsPage />} />
          <Route path="/doneren" element={<DonatePage />} />
          <Route path="/weeskind-sponsoren" element={<WeeskindSponsorenPage />} />
          <Route path="/gezin-sponsoren" element={<GezinSponsorenPage />} />
          <Route path="/anbi" element={<AnbiPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Redirects voor oude/kapotte URLs van kefalatfoundation.com */}
          <Route path="/anbi.html" element={<Navigate to="/anbi" replace />} />
          <Route path="/weeskinderen.html" element={<Navigate to="/weeskind-sponsoren" replace />} />
          <Route path="/weeskind-sponsoren.html" element={<Navigate to="/weeskind-sponsoren" replace />} />
          <Route path="/gezinnen.html" element={<Navigate to="/gezin-sponsoren" replace />} />
          <Route path="/gezin-sponsoren.html" element={<Navigate to="/gezin-sponsoren" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </>
  );
}
