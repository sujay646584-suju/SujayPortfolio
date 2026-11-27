import { Download, Printer } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';

export default function ResumeSection() {
  const featuredProjects = PROJECTS.slice(0, 4);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="scroll-mt-20 border-t border-slate-800/80 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="no-print mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
              Digital Resume
            </p>
            <h2 className="mt-1 text-3xl font-bold text-white">One-Page Resume</h2>
            <p className="mt-2 text-sm text-slate-400">
              Structured from verified profile, education, and project records. Print or save as PDF anytime.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>

            {PROFILE.contact.resumePdfUrl ? (
              <a
                href={PROFILE.contact.resumePdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-navy-900 px-4 py-2 text-sm font-medium text-slate-200 hover:border-blue-500 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-slate-800 bg-navy-900/60 px-3 py-2 text-xs text-slate-400">
                PDF Upload Placeholder (use Print to PDF)
              </span>
            )}
          </div>
        </div>

        {/* One-Page Resume Sheet */}
        <div className="print-resume rounded-xl border border-slate-800 bg-navy-900/80 p-6 sm:p-10 shadow-xl">
          <div className="border-b border-slate-800 pb-5">
            <h3 className="text-2xl font-bold text-white print:text-slate-900">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-blue-400 print:text-blue-700">
              {PROFILE.headline}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400 print:text-slate-600">
              <span>{PROFILE.location}</span>
              <span>
                Email: {PROFILE.contact.email || PROFILE.contact.emailPlaceholder}
              </span>
              <span>
                GitHub: {PROFILE.contact.github || PROFILE.contact.githubPlaceholder}
              </span>
              <span>
                LinkedIn: {PROFILE.contact.linkedin || PROFILE.contact.linkedinPlaceholder}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-6 text-sm">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-blue-700">
                Summary
              </h4>
              <p className="mt-2 leading-relaxed text-slate-300 print:text-slate-700">
                {PROFILE.summary}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-blue-700">
                Education
              </h4>
              <div className="mt-2 space-y-3">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="font-semibold text-white print:text-slate-900">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-400 print:text-slate-600">
                        {edu.institution}, {edu.location}
                      </p>
                    </div>
                    <div className="text-xs text-slate-400 print:text-slate-600 sm:text-right">
                      <span>{edu.period}</span>
                      {edu.score && <span className="ml-2 font-semibold text-blue-400 print:text-slate-800">• {edu.score}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-blue-700">
                Technical Skills
              </h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="text-xs leading-relaxed">
                    <span className="font-semibold text-white print:text-slate-900">
                      {group.category}:{' '}
                    </span>
                    <span className="text-slate-300 print:text-slate-700">
                      {group.items.map((i) => i.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-blue-700">
                Key Projects
              </h4>
              <div className="mt-2 space-y-3">
                {featuredProjects.map((proj) => (
                  <div key={proj.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-white print:text-slate-900">
                        {proj.title}
                      </p>
                      <span className="font-mono text-[11px] text-slate-400 print:text-slate-600">
                        {proj.statusLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-300 print:text-slate-700">
                      {proj.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
