// Resume parsing: PDF text extraction + regex-based field extraction
import type { ParsedResume } from './types';
import { SKILL_TAXONOMY } from './skillDatabase';

let pdfjsLib: any = null;

async function loadPdfjs() {
  if (pdfjsLib) return pdfjsLib;
  const pdfjs = await import('pdfjs-dist');
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  pdfjsLib = pdfjs;
  return pdfjs;
}

export async function extractPdfText(file: File): Promise<string> {
  const pdfjs = await loadPdfjs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str).join(' ');
    fullText += strings + '\n';
  }
  return fullText;
}

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(\+?\d{1,2}[\s.-]?)?(\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}/;
const LINKEDIN_RE = /(linkedin\.com\/in\/[A-Za-z0-9_-]+)/i;
const GITHUB_RE = /(github\.com\/[A-Za-z0-9_-]+)/i;
const URL_RE = /(https?:\/\/[\w\S]+)/i;

function normalizeSkillList(skills: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of skills) {
    const key = s.trim().toLowerCase();
    if (key && !seen.has(key)) {
      seen.add(key);
      out.push(s.trim());
    }
  }
  return out;
}

function extractSkills(text: string): string[] {
  const found: string[] = [];
  const lower = text.toLowerCase();
  for (const skill of SKILL_TAXONOMY) {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z0-9])${escaped.toLowerCase()}([^a-z0-9]|$)`, 'i');
    if (re.test(lower)) {
      found.push(skill);
    }
  }
  return normalizeSkillList(found);
}

function extractSection(text: string, sectionNames: string[]): string[] {
  const lines = text.split(/\n+/);
  const results: string[] = [];
  let capturing = false;
  let buffer: string[] = [];

  const isHeader = (line: string) => {
    const trimmed = line.trim().toLowerCase().replace(/[:：]$/, '');
    return sectionNames.some((n) => trimmed === n || trimmed === n + 's');
  };
  const allHeaders = [
    'experience', 'work experience', 'professional experience', 'employment',
    'education', 'skills', 'technical skills', 'projects', 'certifications',
    'certificates', 'summary', 'objective', 'profile', 'contact', 'awards',
    'languages', 'interests', 'achievements',
  ];
  const isOtherHeader = (line: string) => {
    const trimmed = line.trim().toLowerCase().replace(/[:：]$/, '');
    return allHeaders.some((h) => trimmed === h || trimmed === h + 's');
  };

  for (const line of lines) {
    if (isHeader(line)) {
      if (capturing && buffer.length) results.push(buffer.join(' ').trim());
      capturing = true;
      buffer = [];
      continue;
    }
    if (capturing && isOtherHeader(line) && !isHeader(line)) {
      if (buffer.length) results.push(buffer.join(' ').trim());
      capturing = false;
      buffer = [];
      continue;
    }
    if (capturing) {
      if (line.trim()) buffer.push(line.trim());
    }
  }
  if (capturing && buffer.length) results.push(buffer.join(' ').trim());
  return results.filter((r) => r.length > 0);
}

function extractName(text: string): string {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  for (const line of lines.slice(0, 5)) {
    if (EMAIL_RE.test(line) || PHONE_RE.test(line) || URL_RE.test(line)) continue;
    if (/^(experience|education|skills|summary|objective|profile|contact|projects)/i.test(line)) continue;
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 5 && /^[A-Za-z][A-Za-z.'-]+$/.test(words[0])) {
      return line.replace(/[^A-Za-z .'-]/g, '').trim();
    }
  }
  return '';
}

export function parseResumeText(rawText: string, fileName: string): ParsedResume {
  const emailMatch = rawText.match(EMAIL_RE);
  const phoneMatch = rawText.match(PHONE_RE);
  const linkedinMatch = rawText.match(LINKEDIN_RE);
  const githubMatch = rawText.match(GITHUB_RE);

  const name = extractName(rawText);
  const email = emailMatch ? emailMatch[0] : '';
  const phone = phoneMatch ? phoneMatch[0].trim() : '';
  const linkedin = linkedinMatch ? linkedinMatch[0] : '';
  const github = githubMatch ? githubMatch[0] : '';

  const education = extractSection(rawText, ['education', 'academic background']);
  const skills = extractSkills(rawText);
  const projects = extractSection(rawText, ['projects', 'personal projects', 'academic projects']);
  const certifications = extractSection(rawText, ['certifications', 'certificates', 'licenses']);
  const experience = extractSection(rawText, ['experience', 'work experience', 'professional experience', 'employment', 'internship', 'internships']);

  const wordCount = rawText.split(/\s+/).filter(Boolean).length;

  return {
    rawText,
    name,
    email,
    phone,
    linkedin,
    github,
    education,
    skills,
    projects,
    certifications,
    experience,
    wordCount,
    fileName,
  };
}

export async function parsePdfResume(file: File): Promise<ParsedResume> {
  const text = await extractPdfText(file);
  return parseResumeText(text, file.name);
}
