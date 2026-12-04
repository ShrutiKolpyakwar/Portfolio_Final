export interface Project {
  id: string;
  title: string;
  context: string;
  contribution: string;
  implementation: string;
  tags: string[];
  outcome: string;
  image?: string;
  images?: string[];
  github?: string;
  live?: string;
  category: 'Full-Stack' | 'Frontend' | 'Integrations' | 'Data Analytics' | 'UI/UX Design' | 'Other';
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  score?: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  link?: string;
}
