import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { ProjectStatus } from '../types/portfolio';
import ProjectCard from '../components/ProjectCard';
import ResumeSection from '../components/ResumeSection';

type FilterOption = 'all' | ProjectStatus;

const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All (8)' },
  { key: 'completed_github', label: 'GitHub Published' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'pending_verification', label: 'Pending Verification' },
];

export default function HomePage() {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.status === filter);
  }, [filter]);

  return (
    <main>
      {/* 1. HOME / HERO */}
      <section id="home" className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.14),_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-blue-400 sm:text-xl">
              {PROFILE.headline}
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                Explore Projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors"
              >
                View Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-5 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section id="about" className="scroll-mt-20 border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            About Me
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Engineering Background &amp; Focus
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4 text-slate-300 leading-relaxed">
              <p>
                I am an Information Science and Engineering undergraduate at{' '}
                <span className="font-medium text-white">
                  The National Institute of Engineering (NIE), Mysuru
                </span>
                , building on an earlier{' '}
                <span className="font-medium text-white">
                  Diploma in Civil Engineering (77%)
                </span>{' '}
                from Government Polytechnic, Channasandra.
              </p>
              <p>
                My technical work centers on backend APIs, full-stack web platforms,
                database-backed applications, and applied machine learning. I enjoy
                turning real-world requirements—from geospatial urban heat modeling to
                payment-integrated booking systems—into structured, maintainable software.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-navy-900/60 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-400">
                <Code2 className="h-4 w-4" />
                Technical Interests
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-slate-700/80 bg-navy-950 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS */}
      <section id="skills" className="scroll-mt-20 border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Capabilities
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Skills Organized by Project Usage
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Technologies are grouped by domain and linked to actual project contexts rather than arbitrary proficiency ratings.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-navy-900/60 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name} className="border-b border-slate-800/60 pb-2.5 last:border-none last:pb-0">
                      <p className="text-sm font-medium text-white">{item.name}</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.projects.join(' · ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDUCATION */}
      <section id="education" className="scroll-mt-20 border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Academic Timeline
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">Education</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-slate-800 bg-navy-900/60 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700 bg-navy-950 px-3 py-0.5 font-mono text-xs text-slate-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{edu.institution}</p>
                <p className="mt-0.5 text-xs text-slate-400">{edu.location}</p>

                {edu.score && (
                  <p className="mt-3 inline-block rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-medium text-blue-300">
                    Score: {edu.score}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section id="projects" className="scroll-mt-20 border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                Technical Showcase
              </p>
              <h2 className="mt-1 text-3xl font-bold text-white">Projects</h2>
              <p className="mt-2 text-sm text-slate-400">
                Clearly separated by verified implementation, active progress, and pending verification status.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-800 bg-navy-900 text-slate-300 hover:border-blue-500/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESUME */}
      <ResumeSection />

      {/* 7. CONTACT */}
      <section id="contact" className="scroll-mt-20 border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Get in Touch
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">Contact</h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Open to software development internships, full-stack engineering roles, and technical collaborations.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {/* Email */}
            {PROFILE.contact.email ? (
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-800 bg-navy-900/70 p-6 hover:border-blue-500/50 transition-colors"
              >
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold text-white">Email</span>
                <span className="text-xs text-slate-300 break-all">
                  {PROFILE.contact.email}
                </span>
              </a>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-navy-900/40 p-6">
                <Mail className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-semibold text-white">Email</span>
                <span className="text-xs text-slate-400">
                  {PROFILE.contact.emailPlaceholder}
                </span>
              </div>
            )}

            {/* GitHub */}
            {PROFILE.contact.github ? (
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-800 bg-navy-900/70 p-6 hover:border-blue-500/50 transition-colors"
              >
                <Github className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold text-white">GitHub</span>
                <span className="text-xs text-slate-300">View Profile</span>
              </a>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-navy-900/40 p-6">
                <Github className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-semibold text-white">GitHub</span>
                <span className="text-xs text-slate-400">
                  {PROFILE.contact.githubPlaceholder}
                </span>
              </div>
            )}

            {/* LinkedIn */}
            {PROFILE.contact.linkedin ? (
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-800 bg-navy-900/70 p-6 hover:border-blue-500/50 transition-colors"
              >
                <Linkedin className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold text-white">LinkedIn</span>
                <span className="text-xs text-slate-300">Connect</span>
              </a>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-navy-900/40 p-6">
                <Linkedin className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-semibold text-white">LinkedIn</span>
                <span className="text-xs text-slate-400">
                  {PROFILE.contact.linkedinPlaceholder}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
