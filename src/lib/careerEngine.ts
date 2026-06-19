// Career engine: skill gap analysis, career recommendations, red flag detection
import type { ParsedResume, RoleReadiness, CareerRecommendation, RedFlag, ATSResult } from './types';
import { ROLE_PROFILES } from './skillDatabase';

function skillMatch(userSkills: string[], required: string[]): { matched: string[]; missing: string[] } {
  const userLower = new Set(userSkills.map((s) => s.toLowerCase()));
  const matched: string[] = [];
  const missing: string[] = [];
  for (const r of required) {
    if (userLower.has(r.toLowerCase())) matched.push(r);
    else missing.push(r);
  }
  return { matched, missing };
}

export function analyzeSkillGap(resume: ParsedResume): RoleReadiness[] {
  const results: RoleReadiness[] = [];
  for (const profile of ROLE_PROFILES) {
    const allRequired = [...profile.coreSkills, ...profile.preferredSkills];
    const { matched, missing } = skillMatch(resume.skills, allRequired);
    // Weight core skills more heavily
    const coreResult = skillMatch(resume.skills, profile.coreSkills);
    const preferredResult = skillMatch(resume.skills, profile.preferredSkills);
    const coreRatio = profile.coreSkills.length ? coreResult.matched.length / profile.coreSkills.length : 0;
    const prefRatio = profile.preferredSkills.length ? preferredResult.matched.length / profile.preferredSkills.length : 0;
    const readiness = Math.round((coreRatio * 0.7 + prefRatio * 0.3) * 100);
    results.push({
      role: profile.role,
      readiness,
      matchedSkills: matched,
      missingSkills: missing,
      missingTech: missing,
    });
  }
  return results.sort((a, b) => b.readiness - a.readiness);
}

export function predictTopRole(readiness: RoleReadiness[]): RoleReadiness | null {
  return readiness.length ? readiness[0] : null;
}

export function generateCareerRecommendations(resume: ParsedResume, readiness: RoleReadiness[]): CareerRecommendation[] {
  const recs: CareerRecommendation[] = [];
  const top = readiness.slice(0, 3);
  for (const r of top) {
    const profile = ROLE_PROFILES.find((p) => p.role === r.role);
    if (!profile) continue;
    recs.push({
      role: r.role,
      fitScore: r.readiness,
      requiredSkills: profile.coreSkills,
      certifications: profile.certifications,
      projectIdeas: profile.projectIdeas,
      roadmap: profile.roadmap,
    });
  }
  return recs;
}

export function detectRedFlags(resume: ParsedResume, ats?: ATSResult): RedFlag[] {
  const flags: RedFlag[] = [];

  if (!resume.github) {
    flags.push({
      title: 'Missing GitHub Profile',
      severity: 'medium',
      description: 'No GitHub link detected in your resume.',
      fix: 'Add your GitHub URL to the contact section. For technical roles, a portfolio of repos significantly strengthens your application.',
    });
  }
  if (!resume.linkedin) {
    flags.push({
      title: 'Missing LinkedIn Profile',
      severity: 'medium',
      description: 'No LinkedIn link detected in your resume.',
      fix: 'Add your LinkedIn URL. Many recruiters source candidates directly from LinkedIn.',
    });
  }

  // Weak project descriptions
  const weakProjects = resume.projects.filter((p) => p.split(/\s+/).length < 8);
  if (resume.projects.length > 0 && weakProjects.length > 0) {
    flags.push({
      title: 'Weak Project Descriptions',
      severity: 'high',
      description: `${weakProjects.length} project(s) have very short descriptions (under 8 words).`,
      fix: 'Expand each project to include: problem, your role, technologies used, and measurable outcomes.',
    });
  }
  if (resume.projects.length === 0) {
    flags.push({
      title: 'No Projects Listed',
      severity: 'high',
      description: 'No projects section detected.',
      fix: 'Add 2-3 projects showcasing hands-on skills. Include the tech stack and impact.',
    });
  }

  // No measurable achievements
  const hasMetrics = [...resume.experience, ...resume.projects].some((t) =>
    /\d+%|\d+x|\d+ users|\$\d+|reduced|increased|improved|saved|cut|grew/i.test(t)
  );
  if (!hasMetrics) {
    flags.push({
      title: 'No Measurable Achievements',
      severity: 'high',
      description: 'No quantifiable metrics (%, x, users, $) found in experience or projects.',
      fix: 'Quantify your impact: "reduced latency by 40%", "served 10k+ users", "cut costs by $50k".',
    });
  }

  // Poor keyword usage
  if (resume.skills.length < 5) {
    flags.push({
      title: 'Lack of Technical Skills',
      severity: 'high',
      description: `Only ${resume.skills.length} technical skills detected.`,
      fix: 'List all relevant technologies, frameworks, and tools you know. Aim for 10+ skills.',
    });
  }

  // ATS-unfriendly formatting
  if (/[•●◆▪✦✧]/.test(resume.rawText)) {
    flags.push({
      title: 'ATS-Unfriendly Formatting',
      severity: 'medium',
      description: 'Decorative bullet characters detected that may break ATS parsing.',
      fix: 'Use plain text bullets (-) or standard dots. Avoid special Unicode symbols.',
    });
  }
  if (resume.wordCount < 200) {
    flags.push({
      title: 'Resume Too Short',
      severity: 'medium',
      description: `Resume has only ${resume.wordCount} words.`,
      fix: 'Aim for 400-800 words with detailed, achievement-oriented content.',
    });
  }

  // Missing certifications
  if (resume.certifications.length === 0) {
    flags.push({
      title: 'Missing Certifications',
      severity: 'low',
      description: 'No certifications section detected.',
      fix: 'Add relevant industry certifications (AWS, Google, Microsoft, etc.) to stand out.',
    });
  }

  // Missing email/phone
  if (!resume.email || !resume.phone) {
    flags.push({
      title: 'Incomplete Contact Info',
      severity: 'high',
      description: `Missing ${!resume.email ? 'email' : ''} ${!resume.email && !resume.phone ? 'and' : ''} ${!resume.phone ? 'phone' : ''}.`,
      fix: 'Ensure your email and phone number are clearly visible at the top of the resume.',
    });
  }

  return flags;
}
