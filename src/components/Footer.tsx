import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="p-5 border-t border-light-outline dark:border-dark-outline text-center text-[11px] font-mono text-light-secondary dark:text-dark-secondary space-y-1">
      <div>Designed and developed by {PROFILE.name}</div>
      <div>© 2026. Built in the open.</div>
    </footer>
  );
}
