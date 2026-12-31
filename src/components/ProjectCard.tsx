import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import StatusBadge from './StatusBadge';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  variant?: 'featured' | 'standard';
}

export default function ProjectCard({
  project,
  index,
  variant = 'standard',
}: ProjectCardProps) {
  const num = String(index + 1).padStart(2, '0');
  const displayTech = project.techStack.slice(0, 4);

  if (variant === 'featured') {
    return (
      <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400">
        <div className="grid lg:grid-cols-12">
          <Link
            to={`/projects/${project.slug}`}
            className="relative block overflow-hidden border-b border-zinc-200 bg-zinc-100 lg:col-span-7 lg:border-b-0 lg:border-r"
          >
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              loading="eager"
              className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-zinc-400">
                  PROJECT {num}
                </span>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
                <Link
                  to={`/projects/${project.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {displayTech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
              >
                Project Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block overflow-hidden border-b border-zinc-200 bg-zinc-100"
      >
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-zinc-400">
              PROJECT {num}
            </span>
            <StatusBadge status={project.status} label={project.statusLabel} />
          </div>

          <h3 className="mt-2.5 text-lg font-bold tracking-tight text-zinc-950 sm:text-xl">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-blue-600 transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {displayTech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
          >
            Project Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
