export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  image?: string;
  previewUrl?: string;
  deliverables: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export const PROJECTS: CaseStudy[] = [];
