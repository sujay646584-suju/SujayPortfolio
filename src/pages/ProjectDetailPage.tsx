import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import StatusBadge from '../components/StatusBadge';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-white">Project Not Found</h1>
        <p className="mt-3 text-slate-400">
          The requested project route does not exist in this portfolio.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all projects
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-navy-900/70 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
            {project.domain}
          </span>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>

        <h1 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-slate-300">{project.subtitle}</p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
            >
              <Github className="h-4 w-4" />
              View GitHub Repository
            </a>
          )}
          {project.branch && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-950 px-3 py-2 font-mono text-xs text-slate-300">
              <GitBranch className="h-3.5 w-3.5 text-blue-400" />
              {project.branch}
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-navy-950 px-4 py-2 text-sm font-medium text-slate-200 hover:border-blue-500 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>

        {project.verificationNote && (
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{project.verificationNote}</span>
          </div>
        )}

        {/* Overview */}
        <section className="mt-8 border-t border-slate-800 pt-6">
          <h2 className="text-lg font-semibold text-white">Overview</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            {project.overview}
          </p>
        </section>

        {/* Highlights */}
        <section className="mt-8 border-t border-slate-800 pt-6">
          <h2 className="text-lg font-semibold text-white">
            Key Features &amp; Implementation Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Specifications */}
        {project.specifications && project.specifications.length > 0 && (
          <section className="mt-8 border-t border-slate-800 pt-6">
            <h2 className="text-lg font-semibold text-white">
              Technical Specifications
            </h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-slate-800 bg-navy-950/70 p-3.5"
                >
                  <dt className="font-mono text-xs text-slate-400">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-white">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Tech Stack */}
        <section className="mt-8 border-t border-slate-800 pt-6">
          <h2 className="text-lg font-semibold text-white">Technologies</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700 bg-navy-950 px-3 py-1 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
