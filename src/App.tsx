import { useCallback, useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SearchModal } from './components/SearchModal';
import { PageRoute, ProjectItem } from './data/portfolioData';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { playClickSound } from './utils/sound';

function getRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'projects') return 'projects';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);

  const triggerSound = useCallback(() => {
    playClickSound(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // Sandboxed iframe protection
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => {
          const next = !prev;
          if (next) playClickSound(soundEnabled);
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [soundEnabled]);

  const handleNavigate = useCallback(
    (page: PageRoute) => {
      playClickSound(soundEnabled);
      setCurrentPage(page);
      window.location.hash = page === 'home' ? '' : `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled]
  );

  const handleToggleTheme = useCallback(() => {
    playClickSound(soundEnabled);
    setIsDarkMode((prev) => !prev);
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playClickSound(true);
      return next;
    });
  }, []);

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      playClickSound(soundEnabled);
      setSelectedProject(project);
    },
    [soundEnabled]
  );

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col items-center py-0 sm:py-8 transition-colors duration-150">
      <div className="w-full max-w-[570px] bg-light-surface dark:bg-dark-surface border-x sm:border-y border-light-outline dark:border-dark-outline sm:rounded-lg overflow-hidden flex flex-col shadow-none transition-colors duration-150">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenSearch={() => {
            triggerSound();
            setIsSearchOpen(true);
          }}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenProject={handleOpenProject}
            onSound={triggerSound}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={handleNavigate}
            onOpenProject={handleOpenProject}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenBooking={() => setIsBookingOpen(true)}
            onSound={triggerSound}
          />
        )}

        <Footer />
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={handleOpenProject}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookCall={() => handleNavigate('contact')}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onSound={triggerSound}
      />
    </div>
  );
}
