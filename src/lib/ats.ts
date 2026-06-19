// ATS scoring engine: evaluates resume structure, keywords, skills, projects, contact, formatting
import type { ParsedResume, ATSResult, ATSCategoryScore } from './types';
import { TECH_KEYWORDS, SKILL_TAXONOMY } from './skillDatabase';

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function countKeywordHits(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const kw of keywords) {
    if (lower.includes(kw.toLowerCase())) hits++;
  }
  return hits;
}

export function analyzeATS(resume: ParsedResume): ATSResult {
  const categories: ATSCategoryScore[] = [];
  const suggestions: string[] = [];
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const text = resume.rawText;
  const lower = text.toLowerCase();

  // 1. Resume structure (weight 20)
  {
    const notes: string[] = [];
    let score = 0;
    const sections = [
      { name: 'Experience', present: resume.experience.length > 0 },
      { name: 'Education', present: resume.education.length > 0 },
      { name: 'Skills', present: resume.skills.length > 0 },
      { name: 'Projects', present: resume.projects.length > 0 },
      { name: 'Certifications', present: resume.certifications.length > 0 },
    ];
    const presentCount = sections.filter((s) => s.present).length;
    score = (presentCount / sections.length) * 100;
    for (const s of sections) {
      notes.push(s.present ? `${s.name} section found` : `${s.name} section missing`);
      if (!s.present) suggestions.push(`Add a dedicated "${s.name}" section to improve resume structure.`);
    }
    if (presentCount >= 4) strengths.push('Well-structured resume with clear sections');
    if (presentCount < 3) weaknesses.push('Resume is missing key sections');
    categories.push({ name: 'Resume Structure', score: Math.round(score), weight: 20, notes });
  }

  // 2. Keyword density (weight 20)
  {
    const notes: string[] = [];
    const techHits = countKeywordHits(text, TECH_KEYWORDS);
    const skillHits = resume.skills.length;
    const totalHits = techHits + skillHits;
    let score = clamp(totalHits * 4);
    notes.push(`Detected ${techHits} technical keywords and ${skillHits} listed skills`);
    if (totalHits < 8) {
      suggestions.push('Increase keyword density by adding more relevant technical terms and industry buzzwords.');
      weaknesses.push('Low keyword density');
    } else {
      strengths.push('Good keyword density');
    }
    categories.push({ name: 'Keyword Density', score: Math.round(score), weight: 20, notes });
  }

  // 3. Skills section (weight 15)
  {
    const notes: string[] = [];
    let score = 0;
    if (resume.skills.length === 0) {
      score = 0;
      notes.push('No skills detected');
      suggestions.push('Add a dedicated skills section listing your technical and soft skills.');
      weaknesses.push('Missing skills section');
    } else {
      score = clamp(40 + resume.skills.length * 6);
      notes.push(`${resume.skills.length} skills detected`);
      if (resume.skills.length >= 8) strengths.push('Strong, diverse skills section');
      else suggestions.push('Expand your skills section — aim for at least 8-10 relevant skills.');
    }
    categories.push({ name: 'Skills Section', score: Math.round(score), weight: 15, notes });
  }

  // 4. Projects section (weight 15)
  {
    const notes: string[] = [];
    let score = 0;
    if (resume.projects.length === 0) {
      score = 0;
      notes.push('No projects detected');
      suggestions.push('Add at least 2-3 projects with descriptions of your role, technologies, and impact.');
      weaknesses.push('Missing projects section');
    } else {
      const hasMetrics = resume.projects.some((p) => /\d+%|\d+x|\d+ users|\$\d+|reduced|increased|improved/i.test(p));
      score = clamp(40 + resume.projects.length * 15 + (hasMetrics ? 15 : 0));
      notes.push(`${resume.projects.length} project(s) detected${hasMetrics ? ' with measurable metrics' : ''}`);
      if (!hasMetrics) suggestions.push('Add quantifiable metrics to your projects (e.g., "reduced latency by 30%", "served 1k+ users").');
      strengths.push('Projects section present');
    }
    categories.push({ name: 'Projects Section', score: Math.round(score), weight: 15, notes });
  }

  // 5. Contact information (weight 15)
  {
    const notes: string[] = [];
    const fields = [
      { name: 'Email', present: !!resume.email },
      { name: 'Phone', present: !!resume.phone },
      { name: 'LinkedIn', present: !!resume.linkedin },
      { name: 'GitHub', present: !!resume.github },
    ];
    const presentCount = fields.filter((f) => f.present).length;
    const score = (presentCount / fields.length) * 100;
    for (const f of fields) {
      notes.push(f.present ? `${f.name} found` : `${f.name} missing`);
      if (!f.present) suggestions.push(`Add your ${f.name} link/info to the contact section.`);
    }
    if (presentCount === 4) strengths.push('Complete contact information');
    if (presentCount < 3) weaknesses.push('Incomplete contact information');
    categories.push({ name: 'Contact Information', score: Math.round(score), weight: 15, notes });
  }

  // 6. Formatting (weight 15)
  {
    const notes: string[] = [];
    let score = 100;
    // Word count check
    if (resume.wordCount < 200) {
      score -= 30;
      notes.push('Resume is very short (<200 words)');
      suggestions.push('Expand your resume content — aim for 400-800 words with detailed descriptions.');
      weaknesses.push('Resume content too brief');
    } else if (resume.wordCount > 1200) {
      score -= 15;
      notes.push('Resume is lengthy (>1200 words) — consider trimming');
      suggestions.push('Trim your resume to 1-2 pages; recruiters spend ~6 seconds scanning.');
    } else {
      notes.push(`Good resume length (${resume.wordCount} words)`);
      strengths.push('Appropriate resume length');
    }
    // Check for action verbs
    const actionVerbs = ['developed', 'built', 'designed', 'implemented', 'led', 'created', 'optimized', 'deployed', 'engineered', 'architected'];
    const verbHits = countKeywordHits(text, actionVerbs);
    if (verbHits < 3) {
      score -= 20;
      notes.push('Few action verbs detected');
      suggestions.push('Start bullet points with strong action verbs (Developed, Engineered, Optimized, Led).');
      weaknesses.push('Weak action verb usage');
    } else {
      notes.push(`${verbHits} action verbs detected`);
      strengths.push('Strong action verb usage');
    }
    // Check for special characters that break ATS parsers
    if (/[•●◆▪]/.test(text)) {
      score -= 5;
      notes.push('Special bullet characters detected — use standard dashes or plain bullets');
      suggestions.push('Replace decorative bullet characters with standard "-" or plain bullets for ATS compatibility.');
    }
    categories.push({ name: 'Formatting', score: Math.round(clamp(score)), weight: 15, notes });
  }

  // Weighted total
  const total = Math.round(
    categories.reduce((acc, c) => acc + (c.score * c.weight) / 100, 0)
  );

  return { total, categories, suggestions, strengths, weaknesses };
}
