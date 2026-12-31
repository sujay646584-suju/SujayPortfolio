import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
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
      <main className="mx-auto max-w-3xl bg-[#FAFAFA] px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-950">Project Not Found</h1>
        <p className="mt-3 text-zinc-600">
          The requested project does not exist in this portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#FAFAFA] py-12 text-zinc-900 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <article className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
              {project.domain}
            </span>
            <StatusBadge status={project.status} label={project.statusLabel} />
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            {project.title}
          </h1>
          {project.academicTitle && (
            <p className="mt-2 font-mono text-xs text-zinc-500">
              Academic Title: {project.academicTitle}
            </p>
          )}
          <p className="mt-3 text-base text-zinc-600">{project.subtitle}</p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
              >
                <FileCode2 className="h-4 w-4" />
                API Documentation
              </a>
            )}
            {project.branch && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-600">
                <GitBranch className="h-3.5 w-3.5 text-blue-600" />
                {project.branch}
              </span>
            )}
          </div>

          {project.statusNote && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
              <span>{project.statusNote}</span>
            </div>
          )}

          {/* Screenshots First — Let Real Work Lead */}
          {project.screenshots.length > 0 && (
            <section className="mt-8 border-t border-zinc-200 pt-8">
              <h2 className="text-lg font-bold text-zinc-950">
                Application Screenshots
              </h2>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <figcaption className="border-t border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-600">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Problem Statement */}
          <section className="mt-8 border-t border-zinc-200 pt-8">
            <h2 className="text-lg font-bold text-zinc-950">Problem Statement</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          {/* Objectives / Key Capabilities */}
          <section className="mt-8 border-t border-zinc-200 pt-8">
            <h2 className="text-lg font-bold text-zinc-950">
              Key Capabilities &amp; Objectives
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architecture */}
          <section className="mt-8 border-t border-zinc-200 pt-8">
            <h2 className="text-lg font-bold text-zinc-950">System Architecture</h2>
            <ul className="mt-4 space-y-2.5">
              {project.architecture.map((arch) => (
                <li
                  key={arch}
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{arch}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Data Sources */}
          {project.dataSources && project.dataSources.length > 0 && (
            <section className="mt-8 border-t border-zinc-200 pt-8">
              <h2 className="flex items-center gap-2 text-lg font-bold text-zinc-950">
                <Database className="h-4 w-4 text-blue-600" />
                Data Sources
              </h2>
              <ul className="mt-4 space-y-2">
                {project.dataSources.map((src) => (
                  <li key={src} className="text-sm text-zinc-700">
                    • {src}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Methodology */}
          {project.methodology && project.methodology.length > 0 && (
            <section className="mt-8 border-t border-zinc-200 pt-8">
              <h2 className="text-lg font-bold text-zinc-950">
                Technical Decisions &amp; Methodology
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {project.methodology.map((m) => (
                  <div
                    key={m.title}
                    className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4"
                  >
                    <h3 className="text-sm font-semibold text-zinc-950">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Findings / Highlights */}
          {project.findings && project.findings.length > 0 && (
            <section className="mt-8 border-t border-zinc-200 pt-8">
              <h2 className="text-lg font-bold text-zinc-950">
                Key Highlights &amp; Findings
              </h2>
              {project.findingsNote && (
                <p className="mt-2 text-xs font-medium text-amber-700">
                  {project.findingsNote}
                </p>
              )}
              <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.findings.map((f) => (
                  <div
                    key={f.metric}
                    className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4"
                  >
                    <dt className="font-mono text-sm font-bold text-blue-600">
                      {f.metric}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {f.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Testing & QA */}
          <section className="mt-8 border-t border-zinc-200 pt-8">
            <h2 className="text-lg font-bold text-zinc-950">
              Testing &amp; Quality Assurance
            </h2>
            {project.qaBreakdown && project.qaBreakdown.length > 0 && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-[#FAFAFA]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-200 bg-zinc-100/80 font-mono uppercase text-zinc-500">
                    <tr>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Test Scope</th>
                      <th className="px-4 py-3">Verified Result</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/80 bg-white">
                    {project.qaBreakdown.map((row) => (
                      <tr key={row.category}>
                        <td className="px-4 py-3 font-semibold text-zinc-950 whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="px-4 py-3 text-zinc-600">{row.scope}</td>
                        <td className="px-4 py-3 font-mono text-zinc-800">{row.result}</td>
                        <td className="px-4 py-3 text-right">
                          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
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
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Limitations & Future Scope */}
          {(project.limitations || project.futureScope) && (
            <section className="mt-8 grid gap-6 border-t border-zinc-200 pt-8 md:grid-cols-2">
              {project.limitations && (
                <div>
                  <h2 className="flex items-center gap-2 text-base font-bold text-zinc-950">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    Current Limitations
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600">
                    {project.limitations.map((lim) => (
                      <li key={lim}>• {lim}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.futureScope && (
                <div>
                  <h2 className="text-base font-bold text-zinc-950">Future Scope</h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600">
                    {project.futureScope.map((fs) => (
                      <li key={fs}>• {fs}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Tech Stack */}
          <section className="mt-8 border-t border-zinc-200 pt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Technologies Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-800"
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
