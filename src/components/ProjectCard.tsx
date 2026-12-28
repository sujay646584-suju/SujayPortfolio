import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileCode2, Github } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import StatusBadge from './StatusBadge';

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-blue-950/40">
      {/* Real Application Screenshot */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-slate-950"
      >
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            {project.domain}
          </p>
          <h3 className="mt-1.5 text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>

          <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Main Contribution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {project.mainContribution}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700/80 bg-slate-950 px-2.5 py-0.5 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Verified Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              Live Application
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors"
          >
            Project Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              Source Code
            </a>
          )}

          {project.apiDocsUrl && (
            <a
              href={project.apiDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
            >
              <FileCode2 className="h-3.5 w-3.5" />
              API Docs
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
