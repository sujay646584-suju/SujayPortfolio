export type ProjectStatus = 'live' | 'live_warmup';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  academicTitle?: string;
  subtitle: string;
  domain: string;
  status: ProjectStatus;
  statusLabel: string;
  statusNote?: string;
  summary: string;
  mainContribution: string;
  techStack: string[];
  thumbnail: string;
  thumbnailAlt: string;
  liveUrl?: string;
  githubUrl?: string;
  branch?: string;
  apiDocsUrl?: string;
  // Detailed case study sections
  problemStatement: string;
  objectives: string[];
  architecture: string[];
  dataSources?: string[];
  methodology?: {
    title: string;
    description: string;
  }[];
  findings?: {
    metric: string;
    detail: string;
  }[];
  findingsNote?: string;
  testing: string[];
  qaBreakdown?: {
    category: string;
    scope: string;
    result: string;
    status: string;
  }[];
  limitations?: string[];
  futureScope?: string[];
  screenshots: ProjectScreenshot[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}
