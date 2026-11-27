export type ProjectStatus =
  | 'completed_github'
  | 'in_progress'
  | 'pending_verification';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  domain: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  overview: string;
  techStack: string[];
  highlights: string[];
  specifications?: { label: string; value: string }[];
  githubUrl?: string;
  branch?: string;
  liveUrl?: string;
  verificationNote?: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    projects: string[];
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  note?: string;
}
