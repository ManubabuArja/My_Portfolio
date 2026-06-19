export interface SiteConfig {
  name: string;
  initials: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  tagline: string;
  about: {
    summary: string;
    objective: string;
    interests: string[];
  };
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  github: string | null;
  demo: string | null;
  featured: boolean;
  placeholder: boolean;
}

export interface ExperienceItem {
  id: string;
  type: "experience" | "hackathon" | "extracurricular" | "certification";
  title: string;
  org: string;
  period: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface CPProfile {
  platform: string;
  username: string;
  url: string;
  stat: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}
