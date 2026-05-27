import { useState } from 'react';
import Sidebar, { Page } from './Sidebar';
import TopNavbar from './TopNavbar';
import { useTheme } from '../../context/ThemeContext';

interface LayoutProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  title: string;
  children: React.ReactNode;
}

export default function Layout({ activePage, onNavigate, title, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark } = useTheme();

  const bg = isDark ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900';

  return (
    <div className={`min-h-screen ${bg}`}>
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <TopNavbar title={title} onMenuToggle={() => setMobileOpen(true)} />
      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-4 md:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
