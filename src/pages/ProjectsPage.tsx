import { useMemo, useState } from 'react';
import { ArrowLeft, Search, SearchX } from 'lucide-react';
import { PageRoute, PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsPage({ onNavigate, onOpenProject }: ProjectsPageProps) {
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (project) =>
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.searchKeywords.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <>
      {/* PAGE HEADER SECTION */}
      <div className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h1 className="text-[12px] font-mono uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1">
          Projects
        </h1>
        <p className="text-[20px] leading-[26px] tracking-[-0.3px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          Everything I&apos;ve shipped
        </p>
      </div>

      {/* SUB-NAVIGATION & SEARCH / FILTER ROW */}
      <div className="px-5 py-3 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 bg-light-surface-container/40 dark:bg-dark-surface-container/40">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-[12px] text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Home</span>
        </button>

        <div className="relative max-w-[210px] w-full">
          <Search
            className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-light-secondary dark:text-dark-secondary pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects or tech..."
            aria-label="Filter projects or tech"
            className="w-full pl-7 pr-3 py-1 text-[11px] rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none focus:border-light-on-surface dark:focus:border-dark-on-surface transition-colors"
          />
        </div>
      </div>

      {/* MAIN TWO-COLUMN PROJECT GRID */}
      <main className="p-5">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                headingLevel="h2"
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center flex flex-col items-center justify-center">
            <SearchX
              className="w-7 h-7 text-light-secondary dark:text-dark-secondary mb-2"
              aria-hidden="true"
            />
            <p className="font-medium text-[13px] text-light-on-surface dark:text-dark-on-surface">
              No projects found
            </p>
            <p className="text-[12px] text-light-secondary dark:text-dark-secondary mt-1">
              Try searching for &quot;B2C&quot;, &quot;AI&quot;, or &quot;PMPML&quot;
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 px-3 py-1 rounded border border-light-outline dark:border-dark-outline text-[11px] font-mono text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}
      </main>
    </>
  );
}
