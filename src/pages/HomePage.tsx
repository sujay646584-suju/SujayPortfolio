import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  const [firstProject, ...otherProjects] = FEATURED_PROJECTS;

  return (
    <main className="bg-[#FAFAFA] text-zinc-950">
      {/* SECTION 1 — MINIMAL HERO */}
      <section id="home" className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-500">
            <MapPin className="h-3.5 w-3.5 text-blue-600" />
            {PROFILE.location}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            {PROFILE.heroGreeting}{' '}
            <span className="text-zinc-500">{PROFILE.heroHeadline}</span>
          </h1>

          <p className="mt-5 text-sm font-medium text-zinc-600 sm:text-base">
            {PROFILE.heroRoleLine}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
            >
              Contact Me
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2 — FEATURED PROJECTS (Visual Centerpiece) */}
      <section id="projects" className="scroll-mt-16 border-t border-zinc-200/80 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Selected Work
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Featured Projects
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Three deployed full-stack &amp; applied ML systems
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {firstProject && (
              <ProjectCard project={firstProject} index={0} variant="featured" />
            )}
            <div className="grid gap-8 md:grid-cols-2">
              {otherProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={idx + 1}
                  variant="standard"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — TECHNICAL SKILLS (Clean, Zero Percentage Bars) */}
      <section id="skills" className="scroll-mt-16 border-t border-zinc-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
            Capabilities
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Technical Skills
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {group.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — CONCISE ABOUT */}
      <section id="about" className="scroll-mt-16 border-t border-zinc-200/80 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              About
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Engineering student focused on shipping practical systems.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {PROFILE.aboutSummary}
            </p>
            <p className="mt-3 text-sm font-medium text-zinc-800">
              {PROFILE.aboutGoals}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Education
              </h3>
              <div className="mt-3 divide-y divide-zinc-100">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">{edu.degree}</p>
                      <p className="text-xs text-zinc-500">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Internship Experience
              </h3>
              {PROFILE.experience.map((exp) => (
                <div key={exp.organization} className="mt-3">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <p className="text-sm font-semibold text-zinc-950">{exp.role}</p>
                    <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
                  </div>
                  <p className="text-xs text-zinc-500">
                    {exp.organization} · {exp.location}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {exp.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — MINIMAL CONTACT */}
      <section id="contact" className="scroll-mt-16 border-t border-zinc-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Contact
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Let&apos;s connect for internship or engineering roles.
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Reach out directly via email, LinkedIn, or GitHub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.contact.primaryEmail}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.contact.primaryEmail}
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 hover:border-zinc-950 transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
