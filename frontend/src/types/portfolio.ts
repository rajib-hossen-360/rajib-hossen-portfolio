export interface EngineeringNoteSummary {
  id: string;
  issueNumber: string;
  title: string;
  slug: string;
  category: string;
  summary?: string;
}

export interface Project {
  id: string;
  indexCode: string;
  title: string;
  slug: string;
  category: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  contribution: string;
  thumbnail: string;
  technologies: string[];
  features: string[];
  technicalDecisions: string[];
  challenges: string[];
  futureImprovements: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  engineeringNotes?: EngineeringNoteSummary[];
}

export interface BlogTopic {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  issueCode: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  readingTime: number;
  published: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  topics: BlogTopic[];
}

export interface EngineeringNote {
  id: string;
  issueNumber: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  lesson: string;
  contextNote: string;
  published: boolean;
  sortOrder: number;
  projectId: string | null;
  project: {
    id: string;
    title: string;
    slug: string;
    indexCode: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResponse {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
