export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  summary: string;
  experienceYears: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  availability: string;
}

export interface AboutData {
  headline: string;
  paragraphs: string[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  engineeringPrinciples: {
    title: string;
    description: string;
  }[];
}

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'frameworks'
  | 'cloud'
  | 'tools'
  | 'ai';

export interface SkillItem {
  name: string;
  usage: 'Primary Stack' | 'Project-Applied';
  context: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  type: 'Full-Time' | 'Internship';
  summary: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
}

export type ProjectDiagramType = 'pim-ai' | 'realtime-bidding' | 'policy-diff' | 'timesheet-azure';

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  category: string;
  visibility: 'Enterprise Client Project' | 'Internal Automation Project';
  diagramType: ProjectDiagramType;
  diagramLabel: string;
  overview: string;
  problemSolved: string;
  solutionImplementation: string;
  contribution: string;
  architectureHighlights: string[];
  keyFeatures: string[];
  impactMetrics: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  credentialUrl?: string;
  description: string;
}
