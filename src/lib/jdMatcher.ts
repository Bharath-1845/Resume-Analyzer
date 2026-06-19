// Job description matching engine using TF-IDF cosine similarity + skill overlap
import type { ParsedResume, JDMatchResult } from './types';
import { SKILL_TAXONOMY, TECH_KEYWORDS } from './skillDatabase';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'to', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'as', 'into', 'about', 'than',
  'that', 'this', 'these', 'those', 'it', 'its', 'they', 'them', 'their', 'we', 'you', 'your',
  'our', 'he', 'she', 'his', 'her', 'will', 'would', 'should', 'could', 'can', 'may', 'might',
  'have', 'has', 'had', 'do', 'does', 'did', 'not', 'no', 'yes', 'so', 'if', 'then', 'else',
  'who', 'which', 'what', 'when', 'where', 'why', 'how', 'all', 'any', 'each', 'few', 'more',
  'most', 'other', 'some', 'such', 'only', 'own', 'same', 'very', 'just', 'also', 'well',
  'job', 'role', 'position', 'candidate', 'team', 'work', 'experience', 'skills', 'ability',
  'required', 'requirements', 'responsibilities', 'qualifications', 'preferred', 'plus',
  'must', 'should', 'strong', 'excellent', 'good', 'great', 'year', 'years', 'etc', 'including',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function termFreq(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
  return tf;
}

function cosineSim(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const [k, v] of a) {
    magA += v * v;
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  for (const [, v] of b) magB += v * v;
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function extractSkillsFromText(text: string): string[] {
  const found: string[] = [];
  const lower = text.toLowerCase();
  for (const skill of SKILL_TAXONOMY) {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z0-9])${escaped.toLowerCase()}([^a-z0-9]|$)`, 'i');
    if (re.test(lower)) found.push(skill);
  }
  return found;
}

export function matchJobDescription(resume: ParsedResume, jdText: string): JDMatchResult {
  const resumeTokens = tokenize(resume.rawText);
  const jdTokens = tokenize(jdText);

  const resumeTf = termFreq(resumeTokens);
  const jdTf = termFreq(jdTokens);
  const cosine = cosineSim(resumeTf, jdTf);

  // Skill-based matching
  const resumeSkills = new Set(resume.skills.map((s) => s.toLowerCase()));
  const jdSkills = extractSkillsFromText(jdText);
  const jdSkillSet = new Set(jdSkills.map((s) => s.toLowerCase()));

  const matchingSkills = jdSkills.filter((s) => resumeSkills.has(s.toLowerCase()));
  const missingSkills = jdSkills.filter((s) => !resumeSkills.has(s.toLowerCase()));

  // Keyword extraction from JD (tech keywords not covered by skills)
  const jdKeywords: string[] = [];
  const lowerJd = jdText.toLowerCase();
  for (const kw of TECH_KEYWORDS) {
    if (lowerJd.includes(kw) && !jdKeywords.includes(kw)) jdKeywords.push(kw);
  }
  const lowerResume = resume.rawText.toLowerCase();
  const missingKeywords = jdKeywords.filter((kw) => !lowerResume.includes(kw));

  // Suggested keywords: missing keywords + missing skills, prioritized
  const suggestedKeywords = [...missingSkills, ...missingKeywords].slice(0, 15);

  // Match percent: blend cosine similarity (40%) and skill coverage (60%)
  const skillCoverage = jdSkills.length > 0 ? matchingSkills.length / jdSkills.length : 0;
  const matchPercent = Math.round((cosine * 0.4 + skillCoverage * 0.6) * 100);

  return {
    matchPercent: Math.min(100, matchPercent),
    matchingSkills,
    missingSkills,
    missingKeywords,
    suggestedKeywords,
    cosineSimilarity: cosine,
    jdKeywords,
  };
}
