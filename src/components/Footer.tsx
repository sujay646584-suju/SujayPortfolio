import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
        <div>
          <span className="font-semibold text-zinc-900">{PROFILE.name}</span>
          <span className="mx-2 text-zinc-300">·</span>
          <span>Information Science &amp; Engineering · {PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <span className="text-zinc-400">© {year} {PROFILE.name}</span>
        </div>
      </div>
    </footer>
  );
}
