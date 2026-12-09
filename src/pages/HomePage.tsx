import { useMemo, useState } from 'react';
import { AtSign, BadgeCheck, Mail } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  generateHeatmapWeeks,
  HEATMAP_MONTHS,
  HeatmapCell,
  PageRoute,
  POSITIONING_DOMAINS,
  PositioningDomain,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { ProjectCard } from '../components/ProjectCard';
import { DottedBanner3D } from '../components/DottedBanner3D';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProject: (project: ProjectItem) => void;
  onSound: () => void;
}

const HEATMAP_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-light-outline dark:bg-dark-outline',
  1: 'bg-emerald-200 dark:bg-emerald-950',
  2: 'bg-emerald-400 dark:bg-emerald-800',
  3: 'bg-emerald-600 dark:bg-emerald-600',
  4: 'bg-emerald-700 dark:bg-emerald-500',
};

export function HomePage({ onNavigate, onOpenProject, onSound }: HomePageProps) {
  const heatmapWeeks = useMemo(() => generateHeatmapWeeks(), []);
  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);
  const [activeDomain, setActiveDomain] = useState<PositioningDomain['id'] | null>(null);

  const selectedDomainInfo = POSITIONING_DOMAINS.find((d) => d.id === activeDomain);

  return (
    <>
      {/* INTERACTIVE 3D DOTTED BANNER STRIP */}
      <DottedBanner3D />

      {/* SECTION A: HERO / PROFILE */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex items-center justify-center font-mono font-medium text-sm text-light-primary dark:text-dark-primary shrink-0 select-none">
              {PROFILE.initials}
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-[15px] leading-5 tracking-[-0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.name}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[10px] text-light-secondary dark:text-dark-secondary whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Available
                </span>
              </div>
              <p className="text-[12px] leading-4 text-light-secondary dark:text-dark-secondary mt-0.5">
                {PROFILE.roleLine}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-medium text-[12px] leading-4 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Book a call
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={onSound}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center px-3 py-1.5 rounded-md border border-light-outline dark:border-dark-outline bg-transparent text-light-on-surface dark:text-dark-on-surface font-medium text-[12px] leading-4 hover:bg-light-surface-container dark:hover:bg-dark-surface-container active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Send an email
            </a>
          </div>
        </div>
      </section>

      {/* SECTION B: ABOUT */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          About
        </h2>
        <ul className="space-y-2 text-[13px] leading-[19px] tracking-[-0.1px] text-light-on-surface dark:text-dark-on-surface">
          <li className="flex items-start gap-2">
            <span className="text-light-secondary dark:text-dark-secondary mt-0.5 text-xs" aria-hidden="true">
              •
            </span>
            <span>
              I started with product design, where I learned to understand users, solve problems,
              and create intuitive digital experiences. Over time, I moved closer to engineering,
              turning ideas and designs into functional products.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-light-secondary dark:text-dark-secondary mt-0.5 text-xs" aria-hidden="true">
              •
            </span>
            <span>
              Today, I work at the intersection of{' '}
              <strong className="font-medium underline decoration-light-outline dark:decoration-dark-outline decoration-1 underline-offset-2">
                product design
              </strong>
              ,{' '}
              <strong className="font-medium underline decoration-light-outline dark:decoration-dark-outline decoration-1 underline-offset-2">
                software engineering
              </strong>
              , and{' '}
              <strong className="font-medium underline decoration-light-outline dark:decoration-dark-outline decoration-1 underline-offset-2">
                artificial intelligence
              </strong>
              . I enjoy building end-to-end products, experimenting with emerging technologies, and
              turning complex ideas into simple, usable solutions.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-light-secondary dark:text-dark-secondary mt-0.5 text-xs" aria-hidden="true">
              •
            </span>
            <span>
              Currently working on product development at RBG Labs, IIT Madras, exploring AI
              engineering, LLMs, RAG systems, and agentic workflows. I&apos;m also building Eclipse
              Studio, my AI automation venture.
            </span>
          </li>
        </ul>
      </section>

      {/* SECTION C: CONNECT */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Connect
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onSound}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap"
          >
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.behanceUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onSound}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap"
          >
            <span className="font-mono text-[11px] font-bold" aria-hidden="true">
              Bē
            </span>
            <span>Behance</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Contact</span>
          </button>
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={onSound}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors whitespace-nowrap"
          >
            <AtSign className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </section>

      {/* SECTION D: EXPERIENCE */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Experience
        </h2>
        <div className="divide-y divide-light-outline dark:divide-dark-outline">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center font-mono text-xs font-bold shrink-0 text-light-on-surface dark:text-dark-on-surface">
                  {exp.badge}
                </div>
                <div>
                  <div className="font-medium text-[12px] leading-4 text-light-on-surface dark:text-dark-on-surface">
                    {exp.organization}
                  </div>
                  <div className="text-[12px] leading-4 text-light-secondary dark:text-dark-secondary mt-0.5">
                    {exp.role}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-[11px] tabular-nums text-light-secondary dark:text-dark-secondary">
                  {exp.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION E: ACTIVITY (GITHUB-STYLE HEATMAP) */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
            Activity
          </h2>
          <span className="font-mono text-[11px] tabular-nums text-light-secondary dark:text-dark-secondary">
            {PROFILE.commitCount2026}
          </span>
        </div>

        <div className="p-3 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-x-auto">
          <div className="min-w-[480px]">
            <div className="flex text-[10px] font-mono text-light-secondary dark:text-dark-secondary mb-1.5 pl-6 gap-7">
              {HEATMAP_MONTHS.map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>

            <div className="flex gap-1.5">
              <div className="flex flex-col justify-between text-[9px] font-mono text-light-secondary dark:text-dark-secondary pr-1">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div
                className="flex gap-1"
                onMouseLeave={() => setHoveredCell(null)}
              >
                {heatmapWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((cell) => (
                      <div
                        key={`${cell.week}-${cell.day}`}
                        onMouseEnter={() => setHoveredCell(cell)}
                        className={`heatmap-cell ${HEATMAP_LEVEL_CLASSES[cell.level]} transition-transform duration-100 hover:scale-125`}
                        title={`${cell.dateLabel}: ${cell.contributions} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-light-secondary dark:text-dark-secondary">
              <span className="tabular-nums">
                {hoveredCell
                  ? `${hoveredCell.contributions} contributions on ${hoveredCell.dateLabel}`
                  : 'Learn how we count contributions'}
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="heatmap-cell bg-light-outline dark:bg-dark-outline" />
                <span className="heatmap-cell bg-emerald-200 dark:bg-emerald-950" />
                <span className="heatmap-cell bg-emerald-400 dark:bg-emerald-800" />
                <span className="heatmap-cell bg-emerald-600 dark:bg-emerald-600" />
                <span className="heatmap-cell bg-emerald-700 dark:bg-emerald-500" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F: PROJECTS (FIRST TWO FEATURED IN 2-COLUMN GRID) */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
            Projects
          </h2>
          <span className="text-[12px] text-light-secondary dark:text-dark-secondary">
            Featured works
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              headingLevel="h3"
              onOpenProject={onOpenProject}
            />
          ))}
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline dark:border-dark-outline text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer"
          >
            <span>See all projects</span>
            <span className="font-mono text-xs" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </section>

      {/* SECTION G: SKILLS & AREAS OF INTEREST */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Skills &amp; Areas of Interest
        </h2>
        <div className="space-y-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <span className="font-mono text-[10px] text-light-secondary dark:text-dark-secondary block mb-1.5">
                {group.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded border border-light-outline dark:border-dark-outline text-[11px] font-mono bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: EDUCATION */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Education
        </h2>
        <div className="divide-y divide-light-outline dark:divide-dark-outline">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
            >
              <div>
                <div className="font-medium text-[12px] leading-4 text-light-on-surface dark:text-dark-on-surface">
                  {edu.institution}
                </div>
                {edu.detail && (
                  <div className="text-[12px] text-light-secondary dark:text-dark-secondary mt-0.5">
                    {edu.detail}
                  </div>
                )}
              </div>
              {edu.period && (
                <span className="font-mono text-[11px] tabular-nums text-light-secondary dark:text-dark-secondary shrink-0">
                  {edu.period}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION H: ACHIEVEMENTS */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Achievements
        </h2>
        <div className="divide-y divide-light-outline dark:divide-dark-outline">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item}
              className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
            >
              <div className="font-medium text-[12px] leading-4 text-light-on-surface dark:text-dark-on-surface">
                {item}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION I: PERSONAL POSITIONING DIAGRAM */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline flex flex-col items-center">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-4 self-start">
          Positioning
        </h2>

        <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center my-2">
          <svg
            className="w-full h-full"
            viewBox="0 0 340 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle
              cx="170"
              cy="115"
              r="75"
              className={`transition-colors duration-150 ${
                activeDomain === 'top'
                  ? 'stroke-accent'
                  : 'stroke-light-outline dark:stroke-dark-outline'
              }`}
              strokeWidth={activeDomain === 'top' ? '1.5' : '1'}
              strokeDasharray="2 2"
              fill="transparent"
            />
            <circle
              cx="170"
              cy="225"
              r="75"
              className={`transition-colors duration-150 ${
                activeDomain === 'bottom'
                  ? 'stroke-accent'
                  : 'stroke-light-outline dark:stroke-dark-outline'
              }`}
              strokeWidth={activeDomain === 'bottom' ? '1.5' : '1'}
              strokeDasharray="2 2"
              fill="transparent"
            />
            <circle
              cx="115"
              cy="170"
              r="75"
              className={`transition-colors duration-150 ${
                activeDomain === 'left'
                  ? 'stroke-accent'
                  : 'stroke-light-outline dark:stroke-dark-outline'
              }`}
              strokeWidth={activeDomain === 'left' ? '1.5' : '1'}
              strokeDasharray="2 2"
              fill="transparent"
            />
            <circle
              cx="225"
              cy="170"
              r="75"
              className={`transition-colors duration-150 ${
                activeDomain === 'right'
                  ? 'stroke-accent'
                  : 'stroke-light-outline dark:stroke-dark-outline'
              }`}
              strokeWidth={activeDomain === 'right' ? '1.5' : '1'}
              strokeDasharray="2 2"
              fill="transparent"
            />
          </svg>

          <button
            type="button"
            onMouseEnter={() => setActiveDomain('top')}
            onMouseLeave={() => setActiveDomain(null)}
            onClick={() => {
              onSound();
              setActiveDomain((prev) => (prev === 'top' ? null : 'top'));
            }}
            className={`absolute top-4 text-[11px] font-mono text-center px-2 py-0.5 rounded bg-light-surface dark:bg-dark-surface border transition-colors cursor-pointer ${
              activeDomain === 'top'
                ? 'border-accent text-light-on-surface dark:text-dark-on-surface'
                : 'border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary'
            }`}
          >
            Design Engineer
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDomain('bottom')}
            onMouseLeave={() => setActiveDomain(null)}
            onClick={() => {
              onSound();
              setActiveDomain((prev) => (prev === 'bottom' ? null : 'bottom'));
            }}
            className={`absolute bottom-4 text-[11px] font-mono text-center px-2 py-0.5 rounded bg-light-surface dark:bg-dark-surface border transition-colors cursor-pointer ${
              activeDomain === 'bottom'
                ? 'border-accent text-light-on-surface dark:text-dark-on-surface'
                : 'border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary'
            }`}
          >
            Product Design &amp; Research
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDomain('left')}
            onMouseLeave={() => setActiveDomain(null)}
            onClick={() => {
              onSound();
              setActiveDomain((prev) => (prev === 'left' ? null : 'left'));
            }}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 sm:translate-x-0 text-[10px] font-mono text-center px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border transition-colors cursor-pointer ${
              activeDomain === 'left'
                ? 'border-accent text-light-on-surface dark:text-dark-on-surface'
                : 'border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary'
            }`}
          >
            Backend Architecture
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDomain('right')}
            onMouseLeave={() => setActiveDomain(null)}
            onClick={() => {
              onSound();
              setActiveDomain((prev) => (prev === 'right' ? null : 'right'));
            }}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 sm:translate-x-0 text-[10px] font-mono text-center px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border transition-colors cursor-pointer ${
              activeDomain === 'right'
                ? 'border-accent text-light-on-surface dark:text-dark-on-surface'
                : 'border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary'
            }`}
          >
            Growth &amp; GTM
          </button>

          <div className="absolute z-10 w-9 h-9 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-center shadow-sm">
            <span className="font-mono text-[10px] font-bold text-accent">
              {PROFILE.initials}
            </span>
          </div>
        </div>

        {selectedDomainInfo && (
          <p className="mt-2 text-center text-[11px] font-mono text-light-secondary dark:text-dark-secondary max-w-sm">
            {selectedDomainInfo.summary}
          </p>
        )}
      </section>

      {/* SECTION J: CLOSING CTA */}
      <section className="p-6 text-center flex flex-col items-center">
        <p className="text-[13px] leading-[19px] font-medium text-light-on-surface dark:text-dark-on-surface mb-3">
          Still reading? That means something clicked. Let&apos;s talk.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center justify-center px-4 py-1.5 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-medium text-[12px] leading-4 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
        >
          Book a free call
        </button>
      </section>
    </>
  );
}
