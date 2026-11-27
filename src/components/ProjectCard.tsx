import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import StatusBadge from './StatusBadge';

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-navy-900/70 p-6 transition-all duration-200 hover:border-blue-500/50 hover:bg-navy-900">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-blue-400">{project.domain}</span>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>

        <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-700/80 bg-navy-950 px-2 py-0.5 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="rounded-md border border-slate-800 bg-navy-950 px-2 py-0.5 font-mono text-xs text-slate-400">
              +{project.techStack.length - 6}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
