import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="no-print border-t border-slate-800/80 bg-navy-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
        <p className="text-xs text-slate-500">
          {PROFILE.location}
        </p>
      </div>
    </footer>
  );
}
