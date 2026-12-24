import type { ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import './Layout.css';

export interface LayoutProps {
  children: ReactNode;
  heroOverlay?: boolean;
}

export function Layout({ children, heroOverlay = false }: LayoutProps) {
  const { t } = useLanguage();

  const skipLabel = t({
    nl: 'Ga direct naar de hoofdinhoud',
    en: 'Skip to main content',
    da: 'رفتن مستقیم به محتوای اصلی',
  });

  return (
    <div className="layout-shell">
      <a href="#main-content" className="skip-link">
        {skipLabel}
      </a>
      <AnnouncementBar />
      <div className="layout-stage">
        <Navbar heroOverlay={heroOverlay} />
        <main id="main-content" className="layout-main" tabIndex={-1}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
