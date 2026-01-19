export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  approach: string;
  metrics: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: 'GenAI' | 'CV' | 'ML' | 'NLP';
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'education' | 'training';
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}