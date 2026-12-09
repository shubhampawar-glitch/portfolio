import { Moon, Search, Sun, Volume2, VolumeX } from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenSearch: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  onOpenSearch,
  soundEnabled,
  onToggleSound,
  isDarkMode,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="w-full px-5 py-3 border-b border-light-outline dark:border-dark-outline flex items-center justify-between sticky top-0 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-xs z-30 transition-colors duration-150">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="font-mono text-[12px] leading-4 font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
      >
        {PROFILE.name}
      </button>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <nav className="flex items-center gap-3 text-[12px] leading-4" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs ${
              currentPage === 'projects'
                ? 'text-light-on-surface dark:text-dark-on-surface font-medium underline underline-offset-4 decoration-light-primary dark:decoration-dark-primary'
                : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs ${
              currentPage === 'contact'
                ? 'text-light-on-surface dark:text-dark-on-surface font-medium underline underline-offset-4 decoration-light-primary dark:decoration-dark-primary'
                : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Contact
          </button>
        </nav>

        <div className="h-3.5 w-px bg-light-outline dark:bg-dark-outline shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-1.5 px-2 py-1 rounded border border-light-outline dark:border-dark-outline text-[11px] text-light-secondary dark:text-dark-secondary hover:border-light-on-surface dark:hover:border-dark-on-surface hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title="Search (⌘K)"
          aria-label="Open command search"
        >
          <Search className="w-3 h-3" aria-hidden="true" />
          <kbd className="font-mono text-[10px] hidden sm:inline">⌘K</kbd>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface p-1 rounded transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title={soundEnabled ? 'Mute audio feedback' : 'Enable audio feedback'}
          aria-label={soundEnabled ? 'Mute audio feedback' : 'Enable audio feedback'}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface p-1 rounded transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? (
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
