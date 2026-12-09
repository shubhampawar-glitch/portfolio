import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectWireframePreview } from './ProjectCard';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookCall: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onBookCall,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[520px] bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg overflow-hidden shadow-2xl max-h-[88vh] flex flex-col">
        <div className="px-5 py-3.5 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-wider text-light-secondary dark:text-dark-secondary block">
              {project.role} · {project.year}
            </span>
            <h2
              id="project-modal-title"
              className="text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate"
            >
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded border border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="w-full aspect-[16/9] rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4 flex items-center justify-center">
            <ProjectWireframePreview
              variant={project.previewVariant}
              domainLabel={project.domainLabel}
            />
          </div>

          <p className="text-[13px] leading-[19px] text-light-on-surface dark:text-dark-on-surface">
            {project.fullSummary}
          </p>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-2">
              Key Deliverables &amp; Architecture
            </h3>
            <ul className="space-y-1.5 text-[12px] leading-[18px] text-light-on-surface dark:text-dark-on-surface">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-accent mt-0.5 text-xs">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-2">
              Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded border border-light-outline dark:border-dark-outline text-[11px] font-mono bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-2 bg-light-surface-container/40 dark:bg-dark-surface-container/40">
          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium hover:opacity-90 transition-opacity"
            >
              <span>{project.primaryActionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors"
            >
              <span>{project.secondaryActionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookCall();
            }}
            className="text-[11px] font-mono text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface underline underline-offset-4 cursor-pointer"
          >
            Ask about this project →
          </button>
        </div>
      </div>
    </div>
  );
}
