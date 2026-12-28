import { Github, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
        <div>
          <p className="font-medium text-slate-200">{PROFILE.name}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            B.E. Information Science &amp; Engineering · {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <a
            href={PROFILE.contact.phoneHref}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            {PROFILE.contact.phone}
          </a>
          <a
            href={`mailto:${PROFILE.contact.primaryEmail}`}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
