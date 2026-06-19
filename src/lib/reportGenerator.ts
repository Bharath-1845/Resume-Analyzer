// PDF report generation using jsPDF
import jsPDF from 'jspdf';
import type { ParsedResume, ATSResult, JDMatchResult, RoleReadiness, RedFlag, CareerRecommendation } from './types';

const PRIMARY: [number, number, number] = [79, 70, 229]; // indigo-600
const DARK: [number, number, number] = [30, 27, 75];
const GRAY: [number, number, number] = [107, 114, 128];
const GREEN: [number, number, number] = [16, 185, 129];
const RED: [number, number, number] = [239, 68, 68];
const AMBER: [number, number, number] = [245, 158, 11];

function setColor(doc: jsPDF, c: [number, number, number]) {
  doc.setTextColor(c[0], c[1], c[2]);
}

function sectionHeader(doc: jsPDF, title: string, y: number): number {
  if (y > 270) {
    doc.addPage();
    y = 20;
  }
  setColor(doc, PRIMARY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(title, 14, y);
  doc.setDrawColor(PRIMARY[0], PRIMARY[1], PRIMARY[2]);
  doc.setLineWidth(0.5);
  doc.line(14, y + 2, 196, y + 2);
  return y + 8;
}

function bullet(doc: jsPDF, text: string, y: number, indent = 18): number {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  setColor(doc, [55, 65, 81]);
  const lines = doc.splitTextToSize(`• ${text}`, 190 - indent);
  for (const line of lines) {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, indent, y);
    y += 5;
  }
  return y + 2;
}

function keyValue(doc: jsPDF, key: string, value: string, y: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setColor(doc, DARK);
  if (y > 280) { doc.addPage(); y = 20; }
  doc.text(`${key}:`, 18, y);
  doc.setFont('helvetica', 'normal');
  setColor(doc, [55, 65, 81]);
  const valLines = doc.splitTextToSize(value || 'Not found', 170);
  doc.text(valLines, 18 + doc.getTextWidth(`${key}: `) + 2, y);
  return y + 6;
}

function scoreColor(score: number): [number, number, number] {
  if (score >= 70) return GREEN;
  if (score >= 40) return AMBER;
  return RED;
}

export function generateReport(
  resume: ParsedResume,
  ats: ATSResult,
  jd: JDMatchResult | null,
  readiness: RoleReadiness[],
  redFlags: RedFlag[],
  recommendations: CareerRecommendation[]
): void {
  const doc = new jsPDF();

  // Title banner
  doc.setFillColor(PRIMARY[0], PRIMARY[1], PRIMARY[2]);
  doc.rect(0, 0, 210, 32, 'F');
  setColor(doc, [255, 255, 255]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('AI Resume Analyzer Report', 14, 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Generated for ${resume.name || 'Candidate'}  •  ${new Date().toLocaleDateString()}`, 14, 22);
  doc.setFontSize(9);
  doc.text(resume.fileName, 14, 28);

  let y = 42;

  // Resume Summary
  y = sectionHeader(doc, 'Resume Summary', y);
  y = keyValue(doc, 'Name', resume.name, y);
  y = keyValue(doc, 'Email', resume.email, y);
  y = keyValue(doc, 'Phone', resume.phone, y);
  y = keyValue(doc, 'LinkedIn', resume.linkedin, y);
  y = keyValue(doc, 'GitHub', resume.github, y);
  y = keyValue(doc, 'Skills', resume.skills.join(', '), y);
  y = keyValue(doc, 'Word Count', String(resume.wordCount), y);
  y += 2;

  // ATS Analysis
  y = sectionHeader(doc, 'ATS Analysis', y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  setColor(doc, scoreColor(ats.total));
  doc.text(`Overall ATS Score: ${ats.total}/100`, 14, y);
  y += 6;
  for (const cat of ats.categories) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    setColor(doc, DARK);
    if (y > 280) { doc.addPage(); y = 20; }
    doc.text(`${cat.name}: ${cat.score}/100 (weight ${cat.weight}%)`, 18, y);
    y += 5;
    for (const note of cat.notes) {
      y = bullet(doc, note, y, 22);
    }
  }
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  setColor(doc, DARK);
  if (y > 270) { doc.addPage(); y = 20; }
  doc.text('Suggestions:', 14, y); y += 5;
  for (const s of ats.suggestions) y = bullet(doc, s, y);

  // Job Match
  if (jd) {
    y = sectionHeader(doc, 'Job Match Analysis', y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    setColor(doc, scoreColor(jd.matchPercent));
    doc.text(`Match: ${jd.matchPercent}%`, 14, y); y += 7;
    y = bullet(doc, `Matching skills: ${jd.matchingSkills.join(', ') || 'None'}`, y);
    y = bullet(doc, `Missing skills: ${jd.missingSkills.join(', ') || 'None'}`, y);
    y = bullet(doc, `Missing keywords: ${jd.missingKeywords.join(', ') || 'None'}`, y);
    y = bullet(doc, `Suggested keywords to add: ${jd.suggestedKeywords.join(', ') || 'None'}`, y);
  }

  // Skill Gap
  y = sectionHeader(doc, 'Skill Gap Analysis', y);
  for (const r of readiness) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    setColor(doc, DARK);
    if (y > 275) { doc.addPage(); y = 20; }
    doc.text(`${r.role}: ${r.readiness}% ready`, 18, y);
    y += 5;
    y = bullet(doc, `Missing: ${r.missingSkills.join(', ') || 'None'}`, y, 22);
  }

  // Red Flags
  y = sectionHeader(doc, 'Resume Red Flags', y);
  for (const f of redFlags) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    const sc = f.severity === 'high' ? RED : f.severity === 'medium' ? AMBER : GRAY;
    setColor(doc, sc);
    if (y > 275) { doc.addPage(); y = 20; }
    doc.text(`[${f.severity.toUpperCase()}] ${f.title}`, 18, y); y += 5;
    y = bullet(doc, f.description, y, 22);
    y = bullet(doc, `Fix: ${f.fix}`, y, 22);
  }

  // Recommendations
  y = sectionHeader(doc, 'Career Recommendations', y);
  for (const rec of recommendations) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    setColor(doc, PRIMARY);
    if (y > 270) { doc.addPage(); y = 20; }
    doc.text(`${rec.role} (Fit: ${rec.fitScore}%)`, 18, y); y += 6;
    y = bullet(doc, `Required skills: ${rec.requiredSkills.join(', ')}`, y, 22);
    y = bullet(doc, `Certifications: ${rec.certifications.join(', ')}`, y, 22);
    y = bullet(doc, `Project ideas: ${rec.projectIdeas.join(' | ')}`, y, 22);
    for (const phase of rec.roadmap) {
      y = bullet(doc, `${phase.phase}: ${phase.tasks.join('; ')}`, y, 22);
    }
    y += 2;
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    setColor(doc, GRAY);
    doc.text(`AI Resume Analyzer • Page ${i} of ${pageCount}`, 14, 290);
  }

  doc.save(`resume-report-${(resume.name || 'candidate').replace(/\s+/g, '-').toLowerCase()}.pdf`);
}
