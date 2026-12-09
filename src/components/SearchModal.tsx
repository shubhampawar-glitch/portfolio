import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FolderGit2, Home, Mail, Search } from 'lucide-react';
import { PageRoute, PROJECTS, ProjectItem, SKILL_GROUPS } from '../data/portfolioData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface SearchEntry {
  id: string;
  label: string;
  meta: string;
  keywords: string;
  kind: 'route' | 'project' | 'skill';
  action: () => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onNavigate,
  onSelectProject,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const entries = useMemo<SearchEntry[]>(() => {
    const routeEntries: SearchEntry[] = [
      {
        id: 'nav-home',
        label: 'Go to Home',
        meta: 'Profile, Experience, Positioning',
        keywords: 'home profile experience activity heatmap skills education achievements',
        kind: 'route',
        action: () => {
          onNavigate('home');
          onClose();
        },
      },
      {
        id: 'nav-projects',
        label: 'Go to Projects',
        meta: 'View all 6 shipped apps',
        keywords: 'projects shipped apps portfolio work case studies',
        kind: 'route',
        action: () => {
          onNavigate('projects');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Go to Contact',
        meta: 'Calendly & Direct Email',
        keywords: 'contact email call calendly message linkedin hire',
        kind: 'route',
        action: () => {
          onNavigate('contact');
          onClose();
        },
      },
    ];

    const projectEntries: SearchEntry[] = PROJECTS.map((project, idx) => ({
      id: `proj-${project.id}`,
      label: project.shortName,
      meta: `Project #${idx + 1} · ${project.tags[0]}`,
      keywords: `${project.name} ${project.description} ${project.searchKeywords}`,
      kind: 'project',
      action: () => {
        onSelectProject(project);
        onClose();
      },
    }));

    const skillEntries: SearchEntry[] = SKILL_GROUPS.flatMap((group) =>
      group.items.map((skill) => ({
        id: `skill-${skill}`,
        label: skill,
        meta: group.category,
        keywords: `${skill} ${group.category}`,
        kind: 'skill',
        action: () => {
          onNavigate('home');
          onClose();
        },
      }))
    );

    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [...routeEntries, ...projectEntries];
    }

    return [...routeEntries, ...projectEntries, ...skillEntries].filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.meta.toLowerCase().includes(normalized) ||
        item.keywords.toLowerCase().includes(normalized)
    );
  }, [query, onNavigate, onSelectProject, onClose]);

  useEffect(() => {
    if (activeIndex >= entries.length) {
      setActiveIndex(0);
    }
  }, [entries.length, activeIndex]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (entries.length > 0) {
        setActiveIndex((prev) => (prev + 1) % entries.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (entries.length > 0) {
        setActiveIndex((prev) => (prev - 1 + entries.length) % entries.length);
      }
    } else if (e.key === 'Enter' && entries[activeIndex]) {
      e.preventDefault();
      entries[activeIndex].action();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const renderIcon = (entry: SearchEntry) => {
    if (entry.id === 'nav-home') return <Home className="w-3.5 h-3.5 shrink-0" />;
    if (entry.id === 'nav-projects') return <FolderGit2 className="w-3.5 h-3.5 shrink-0" />;
    if (entry.id === 'nav-contact') return <Mail className="w-3.5 h-3.5 shrink-0" />;
    return <ArrowRight className="w-3.5 h-3.5 shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg overflow-hidden shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="p-3 border-b border-light-outline dark:border-dark-outline flex items-center gap-2">
          <Search className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, skills, or navigate..."
            className="w-full bg-transparent border-none text-[12px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[10px] text-light-secondary dark:text-dark-secondary border border-light-outline dark:border-dark-outline px-1.5 py-0.5 rounded hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="p-2 max-h-72 overflow-y-auto divide-y divide-light-outline dark:divide-dark-outline text-[12px]">
          {entries.length === 0 ? (
            <div className="py-8 text-center text-light-secondary dark:text-dark-secondary text-[12px]">
              No matching pages, projects, or skills.
            </div>
          ) : (
            entries.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                onClick={entry.action}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full flex items-center justify-between gap-3 p-2 rounded text-left transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="text-light-secondary dark:text-dark-secondary">
                    {renderIcon(entry)}
                  </span>
                  <span className="truncate font-medium">{entry.label}</span>
                </span>
                <span className="font-mono text-[10px] text-light-secondary dark:text-dark-secondary shrink-0">
                  {entry.meta}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
