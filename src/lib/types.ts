// Shared types for the Resume Analyzer platform

export interface ParsedResume {
  rawText: string;
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  education: string[];
  skills: string[];
  projects: string[];
  certifications: string[];
  experience: string[];
  wordCount: number;
  fileName: string;
}

export interface ATSCategoryScore {
  name: string;
  score: number;
  weight: number;
  notes: string[];
}

export interface ATSResult {
  total: number;
  categories: ATSCategoryScore[];
  suggestions: string[];
  strengths: string[];
  weaknesses: string[];
}

export interface JDMatchResult {
  matchPercent: number;
  matchingSkills: string[];
  missingSkills: string[];
  missingKeywords: string[];
  suggestedKeywords: string[];
  cosineSimilarity: number;
  jdKeywords: string[];
}

export interface RoleReadiness {
  role: string;
  readiness: number;
  matchedSkills: string[];
  missingSkills: string[];
  missingTech: string[];
}

export interface RedFlag {
  title: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  fix: string;
}

export interface CareerRecommendation {
  role: string;
  fitScore: number;
  requiredSkills: string[];
  certifications: string[];
  projectIdeas: string[];
  roadmap: { phase: string; tasks: string[] }[];
}

export interface AnalysisSession {
  id?: string;
  created_at?: string;
  ats_score?: number;
  jd_match?: number;
  role_predictions?: any;
  resume_data?: any;
}
