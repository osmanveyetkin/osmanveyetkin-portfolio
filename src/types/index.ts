export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  locale: string;
  links: {
    github: string;
    linkedin: string;
    twitter?: string;
    email: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  highlights: string[];
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  period: string;
  grade?: string;
  ongoing?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
