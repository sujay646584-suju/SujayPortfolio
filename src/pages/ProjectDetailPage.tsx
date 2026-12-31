import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  Github,
  Info,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';
import StatusBadge from '../components/StatusBadge';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-white">Project Not Found</h1>
        <p className="mt-3 text-slate-400">
          The requested project does not exist in this portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-slate-950 py-14 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Featured Projects
        </Link>

        <article className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
              {project.domain}
            </span>
            <StatusBadge status={project.status} label={project.statusLabel} />
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          {project.academicTitle && (
            <p className="mt-2 font-mono text-xs text-slate-400">
              Academic Title: {project.academicTitle}
            </p>
          )}
          <p className="mt-3 text-base text-slate-300">{project.subtitle}</p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                Live Application
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub Source
              </a>
            )}
            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors"
              >
                <FileCode2 className="h-4 w-4" />
                API Documentation
              </a>
            )}
            {project.branch && (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-400">
                <GitBranch className="h-3.5 w-3.5 text-blue-400" />
                {project.branch}
              </span>
            )}
          </div>

          {project.statusNote && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-sky-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{project.statusNote}</span>
            </div>
          )}

          {/* Screenshots */}
          {project.screenshots.length > 0 && (
            <section className="mt-8 border-t border-slate-800 pt-8">
              <h2 className="text-lg font-bold text-white">
                Application Screenshots
              </h2>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <figcaption className="border-t border-slate-800 px-4 py-2.5 text-xs text-slate-400">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Problem Statement */}
          <section className="mt-8 border-t border-slate-800 pt-8">
            <h2 className="text-lg font-bold text-white">Problem Statement</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          {/* Objectives */}
          <section className="mt-8 border-t border-slate-800 pt-8">
            <h2 className="text-lg font-bold text-white">Project Objectives</h2>
            <ul className="mt-4 space-y-2.5">
              {project.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architecture */}
          <section className="mt-8 border-t border-slate-800 pt-8">
            <h2 className="text-lg font-bold text-white">System Architecture</h2>
            <ul className="mt-4 space-y-2.5">
              {project.architecture.map((arch) => (
                <li
                  key={arch}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  <span>{arch}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Data Sources */}
          {project.dataSources && project.dataSources.length > 0 && (
            <section className="mt-8 border-t border-slate-800 pt-8">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Database className="h-4 w-4 text-blue-400" />
                Data Sources
              </h2>
              <ul className="mt-4 space-y-2">
                {project.dataSources.map((src) => (
                  <li key={src} className="text-sm text-slate-300">
                    • {src}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Methodology */}
          {project.methodology && project.methodology.length > 0 && (
            <section className="mt-8 border-t border-slate-800 pt-8">
              <h2 className="text-lg font-bold text-white">
                Technical Methodology
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {project.methodology.map((m) => (
                  <div
                    key={m.title}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <h3 className="text-sm font-semibold text-blue-300">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Selected Findings */}
          {project.findings && project.findings.length > 0 && (
            <section className="mt-8 border-t border-slate-800 pt-8">
              <h2 className="text-lg font-bold text-white">Selected Findings</h2>
              {project.findingsNote && (
                <p className="mt-2 text-xs text-amber-300">
                  {project.findingsNote}
                </p>
              )}
              <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.findings.map((f) => (
                  <div
                    key={f.metric}
                    className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
                  >
                    <dt className="font-mono text-sm font-bold text-blue-400">
                      {f.metric}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                      {f.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Testing */}
          <section className="mt-8 border-t border-slate-800 pt-8">
            <h2 className="text-lg font-bold text-white">
              Testing &amp; Quality Assurance
            </h2>
            {project.qaBreakdown && project.qaBreakdown.length > 0 && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 bg-slate-900/90 font-mono uppercase text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Test Scope</th>
                      <th className="px-4 py-3">Verified Result</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {project.qaBreakdown.map((row) => (
                      <tr key={row.category}>
                        <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="px-4 py-3 text-slate-300">{row.scope}</td>
                        <td className="px-4 py-3 font-mono text-slate-200">{row.result}</td>
                        <td className="px-4 py-3 text-right">
                          <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <ul className="mt-4 space-y-2">
              {project.testing.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Limitations & Future Scope */}
          {(project.limitations || project.futureScope) && (
            <section className="mt-8 grid gap-6 border-t border-slate-800 pt-8 md:grid-cols-2">
              {project.limitations && (
                <div>
                  <h2 className="flex items-center gap-2 text-base font-bold text-white">
                    <AlertCircle className="h-4 w-4 text-amber-400" />
                    Limitations
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                    {project.limitations.map((lim) => (
                      <li key={lim}>• {lim}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.futureScope && (
                <div>
                  <h2 className="text-base font-bold text-white">Future Scope</h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                    {project.futureScope.map((fs) => (
                      <li key={fs}>• {fs}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Tech Stack */}
          <section className="mt-8 border-t border-slate-800 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Technologies Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
