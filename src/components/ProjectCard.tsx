import { Bus } from 'lucide-react';
import { ProjectItem, ProjectPreviewVariant } from '../data/portfolioData';

export function ProjectWireframePreview({
  variant,
  domainLabel,
}: {
  variant: ProjectPreviewVariant;
  domainLabel: string;
}) {
  if (variant === 'b2c') {
    return (
      <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1">
          <span className="font-mono text-[9px] text-light-secondary dark:text-dark-secondary">
            {domainLabel}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        </div>
        <div className="space-y-1">
          <div className="h-2 w-3/4 rounded bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="h-2 w-1/2 rounded bg-light-surface-container dark:bg-dark-surface-container" />
        </div>
        <div className="flex gap-1">
          <div className="h-4 flex-1 rounded bg-light-primary dark:bg-dark-primary opacity-80" />
          <div className="h-4 w-10 rounded border border-light-outline dark:border-dark-outline" />
        </div>
      </div>
    );
  }

  if (variant === 'aivideo') {
    return (
      <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1">
          <span className="font-mono text-[9px] text-light-secondary dark:text-dark-secondary">
            {domainLabel}
          </span>
          <span className="font-mono text-[9px] text-accent">v1.0</span>
        </div>
        <div className="space-y-1">
          <div className="h-2 w-2/3 rounded bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="h-2 w-full rounded bg-light-surface-container dark:bg-dark-surface-container" />
        </div>
        <div className="flex justify-between items-center text-[8px] font-mono text-light-secondary dark:text-dark-secondary">
          <span>RAG pipeline</span>
          <span>video synth</span>
        </div>
      </div>
    );
  }

  if (variant === 'pmpml') {
    return (
      <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1 font-mono text-[9px]">
          <span className="text-light-secondary dark:text-dark-secondary">{domainLabel}</span>
          <Bus className="w-3 h-3 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-center gap-1.5 py-1">
          <span className="px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-[8px] font-mono text-light-on-surface dark:text-dark-on-surface">
            Route 102
          </span>
          <span className="text-[8px] font-mono text-accent">● On Time</span>
        </div>
        <div className="font-mono text-[8px] text-center text-light-secondary dark:text-dark-secondary">
          Public Transit Experience Redesign
        </div>
      </div>
    );
  }

  if (variant === 'pribeauty') {
    return (
      <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150 font-mono text-[8px]">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1">
          <span className="text-light-on-surface dark:text-dark-on-surface">{domainLabel}</span>
          <span className="text-accent font-bold">Spec v2</span>
        </div>
        <div className="space-y-0.5 text-light-secondary dark:text-dark-secondary text-[7px]">
          <div>• User persona: Premium salon customers</div>
          <div>• Core Flow: Dynamic slot booking &amp; checkout</div>
        </div>
        <div className="text-[8px] font-mono text-light-on-surface dark:text-dark-on-surface font-medium">
          Production Architecture Spec
        </div>
      </div>
    );
  }

  if (variant === 'stitch') {
    return (
      <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150 font-mono text-[8px]">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1">
          <span className="text-light-secondary dark:text-dark-secondary">{domainLabel}</span>
          <span className="text-accent">tokens</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <div className="h-5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="h-5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="h-5 rounded bg-light-primary dark:bg-dark-primary opacity-80" />
        </div>
        <div className="flex justify-between text-light-secondary dark:text-dark-secondary">
          <span>spacing: 4px</span>
          <span>radius: 6px</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-150 font-mono text-[8px]">
      <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-1">
        <span className="text-light-secondary dark:text-dark-secondary">{domainLabel}</span>
        <span className="text-accent">eval</span>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-light-secondary dark:text-dark-secondary">
          <span>retriever → rerank</span>
          <span className="text-light-on-surface dark:text-dark-on-surface">94%</span>
        </div>
        <div className="h-1.5 w-full rounded bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
          <div className="h-full w-4/5 bg-accent rounded" />
        </div>
      </div>
      <div className="text-light-secondary dark:text-dark-secondary">
        Agentic Prompt Harness
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: 'h2' | 'h3';
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  headingLevel = 'h2',
  onOpenProject,
}: ProjectCardProps) {
  const HeadingTag = headingLevel;

  return (
    <article
      onClick={() => onOpenProject(project)}
      className="group rounded-md border border-light-outline dark:border-dark-outline overflow-hidden bg-light-surface dark:bg-dark-surface flex flex-col transition-all duration-150 hover:border-light-secondary dark:hover:border-dark-secondary cursor-pointer"
    >
      <div className="relative w-full aspect-[16/10] bg-light-surface-container dark:bg-dark-surface-container overflow-hidden border-b border-light-outline dark:border-dark-outline p-3 flex items-center justify-center">
        <ProjectWireframePreview
          variant={project.previewVariant}
          domainLabel={project.domainLabel}
        />
      </div>

      <div className="p-3 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <HeadingTag className="font-medium text-[12px] leading-4 text-light-on-surface dark:text-dark-on-surface truncate">
            {project.shortName}
          </HeadingTag>

          <div
            className="flex items-center gap-1.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="px-1.5 py-0.5 rounded text-[10px] font-medium border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {project.primaryActionLabel}
            </button>
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="px-1.5 py-0.5 rounded text-[10px] font-medium border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {project.secondaryActionLabel}
            </button>
          </div>
        </div>

        <p className="text-light-secondary dark:text-dark-secondary text-[12px] leading-4 line-clamp-2 mb-3">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-secondary dark:text-dark-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
