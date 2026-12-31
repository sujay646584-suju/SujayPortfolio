import { motion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  return (
    <main>
      {/* SECTION 1 — HERO (Dark Navy) */}
      <section
        id="home"
        className="relative overflow-hidden bg-slate-950 py-20 sm:py-28"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.18),_transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroSupporting}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {PROFILE.name}
              </span>
              <span>B.E. Information Science &amp; Engineering, NIE Mysuru</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-colors"
              >
                View My Projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.resumePdfUrl}
                download="Sujay_B_Professional_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-blue-500/60 hover:bg-slate-800 transition-colors"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-5 py-3 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Subtle Tech-Inspired Architecture Card (No Fake Photos/Logos) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-blue-400" />
                  <span className="font-mono text-xs font-medium text-slate-300">
                    developer_profile.json
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  Open to Internships
                </span>
              </div>

              <div className="mt-4 space-y-3.5 font-mono text-xs">
                <div>
                  <span className="text-slate-500">focus:</span>{' '}
                  <span className="text-blue-300">
                    Python · Django · FastAPI · React · AI/ML
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">production_systems:</span>
                  <ul className="mt-1.5 space-y-1.5 pl-3 text-slate-300">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      DivyaSeva (Django + PostgreSQL + Razorpay)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      Mysuru Urban Heat (FastAPI + React + Random Forest)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      VidyaPath (Next.js 15 + Supabase + RLS)
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="text-slate-500">experience:</span>{' '}
                  <span className="text-slate-200">
                    BWSSB Operations &amp; Telemetry Intern
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">target_locations:</span>{' '}
                  <span className="text-slate-200">Bengaluru · Mysuru</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT ME (Crisp Light Section for Visual Contrast) */}
      <section
        id="about"
        className="scroll-mt-16 border-t border-slate-200 bg-white py-20 text-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                About Me
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Building complete systems from data to deployment.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-8">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm text-slate-700">
                <span className="font-semibold text-blue-900">Career Focus: </span>
                {PROFILE.careerDirection}. {PROFILE.availability}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FEATURED PROJECTS (Dark Slate-Navy Section — 3 Production Projects) */}
      <section
        id="projects"
        className="scroll-mt-16 border-t border-slate-800 bg-slate-950 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
              Featured Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production &amp; Research Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Three end-to-end systems demonstrating full-stack backend engineering,
              payment reliability, geospatial machine learning, EdTech platform
              architecture, and interactive data visualization.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — EXPERIENCE (Light Neutral Section) */}
      <section
        id="experience"
        className="scroll-mt-16 border-t border-slate-200 bg-slate-50 py-20 text-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Industry Internship
          </h2>

          <div className="mt-8 space-y-6">
            {PROFILE.experience.map((exp) => (
              <div
                key={exp.organization}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-blue-700">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-slate-500 sm:text-right">
                    <p className="font-mono text-slate-700">{exp.period}</p>
                    <p className="mt-0.5">{exp.location}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — EDUCATION & CERTIFICATIONS (White Section) */}
      <section
        id="education"
        className="scroll-mt-16 border-t border-slate-200 bg-white py-20 text-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Education */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Academic Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Education
              </h2>

              <div className="mt-8 space-y-5">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                        <GraduationCap className="h-4 w-4" />
                        {edu.institution}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 font-mono text-xs text-slate-600">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{edu.location}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Verified Credentials
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Certifications
              </h2>

              <div className="mt-8 space-y-4">
                {PROFILE.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — SKILLS (Dark Section — Clean, Grounded, No Fake Bars) */}
      <section
        id="skills"
        className="scroll-mt-16 border-t border-slate-800 bg-slate-900 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Skills &amp; Technologies
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Grounded directly in my resume and verified project implementations.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {group.category === 'Programming' ? (
                    <Code2 className="h-4 w-4" />
                  ) : (
                    <Layers className="h-4 w-4" />
                  )}
                  <h3>{group.category}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — CONTACT & RESUME (Deep Navy Section) */}
      <section
        id="contact"
        className="scroll-mt-16 border-t border-slate-800 bg-slate-950 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
                Contact &amp; Resume
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Let&apos;s connect for internships &amp; developer roles.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                I am actively looking for software development, Python full-stack,
                and backend engineering opportunities in Bengaluru and Mysuru. Feel
                free to reach out directly by phone or email, or download my
                updated ATS-friendly resume.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={PROFILE.contact.phoneHref}
                className="flex flex-col gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-blue-500/60 transition-colors"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-semibold text-white">Phone</span>
                <span className="font-mono text-xs text-slate-300">
                  {PROFILE.contact.phone}
                </span>
              </a>

              <a
                href={`mailto:${PROFILE.contact.primaryEmail}`}
                className="flex flex-col gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-blue-500/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-semibold text-white">Primary Email</span>
                <span className="text-xs text-slate-300 break-all">
                  {PROFILE.contact.primaryEmail}
                </span>
              </a>

              <a
                href={`mailto:${PROFILE.contact.collegeEmail}`}
                className="flex flex-col gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-blue-500/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-semibold text-white">College Email</span>
                <span className="text-xs text-slate-300 break-all">
                  {PROFILE.contact.collegeEmail}
                </span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-blue-500/60 transition-colors"
              >
                <Github className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-semibold text-white">GitHub</span>
                <span className="text-xs text-slate-300 truncate">
                  {PROFILE.contact.githubHandle}
                </span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-6">
              <a
                href={PROFILE.contact.resumePdfUrl}
                download="Sujay_B_Professional_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <a
                href={`mailto:${PROFILE.contact.primaryEmail}?subject=Opportunity%20for%20Sujay%20B`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
