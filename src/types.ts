export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  live?: string;
  category: 'analytics' | 'fullstack' | 'ai' | 'other';
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badgeUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface TimelineEvent {
  id: string;
  type: 'education' | 'internship' | 'certification';
  title: string;
  subtitle: string;
  period: string;
  description: string;
}

export interface Achievement {
  id: string;
  metric: string;
  title: string;
  description: string;
}
