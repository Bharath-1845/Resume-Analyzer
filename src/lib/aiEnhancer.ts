// AI Resume Enhancement engine: rule-based bullet-point rewriting using action verbs
// and professional templates (no external API key required — fully client-side).

const ACTION_VERBS: string[] = [
  'Developed', 'Engineered', 'Architected', 'Designed', 'Implemented', 'Built',
  'Created', 'Optimized', 'Deployed', 'Automated', 'Led', 'Spearheaded',
  'Established', 'Streamlined', 'Orchestrated', 'Delivered', 'Transformed',
  'Pioneered', 'Migrated', 'Refactored', 'Integrated', 'Scaled', 'Launched',
];

// Pattern-based enhancement templates
const TEMPLATES: { match: RegExp; transform: (m: RegExpMatchArray, original: string) => string }[] = [
  // "Built X project" -> professional version
  {
    match: /^built\s+(.+?)\s*(?:project|system|app|application)?\.?$/i,
    transform: (m, original) => {
      const subject = m[1].trim();
      return `Developed a ${subject} system leveraging modern engineering practices, delivering a robust and scalable solution with clean architecture and comprehensive test coverage.`;
    },
  },
  // "Made X" -> "Developed X"
  {
    match: /^made\s+(.+)\.?$/i,
    transform: (m) => `Developed ${m[1].trim()}, implementing core functionality with a focus on reliability, maintainability, and performance optimization.`,
  },
  // "Worked on X"
  {
    match: /^worked\s+on\s+(.+)\.?$/i,
    transform: (m) => `Contributed to ${m[1].trim()}, collaborating cross-functionally to design, implement, and ship key features that improved system reliability and user experience.`,
  },
  // "Did X"
  {
    match: /^did\s+(.+)\.?$/i,
    transform: (m) => `Executed ${m[1].trim()}, driving the initiative from conception to delivery while ensuring alignment with business objectives and technical standards.`,
  },
  // "Helped with X"
  {
    match: /^helped\s+(?:with\s+)?(.+)\.?$/i,
    transform: (m) => `Collaborated on ${m[1].trim()}, providing technical expertise that accelerated delivery and elevated overall solution quality.`,
  },
  // "Used X to do Y"
  {
    match: /^used\s+(.+?)\s+to\s+(.+)\.?$/i,
    transform: (m) => `Leveraged ${m[1].trim()} to ${m[2].trim()}, resulting in improved efficiency and a measurable reduction in manual effort.`,
  },
  // "Responsible for X"
  {
    match: /^responsible\s+for\s+(.+)\.?$/i,
    transform: (m) => `Owned ${m[1].trim()}, taking full accountability for design, implementation, and ongoing maintenance while ensuring high availability and performance.`,
  },
  // "Created X" already good, enhance
  {
    match: /^created\s+(.+)\.?$/i,
    transform: (m) => `Designed and built ${m[1].trim()}, delivering a production-ready solution that met stakeholder requirements and followed best engineering practices.`,
  },
];

// Tech keyword enrichment: detect domain and add relevant technical context
function enrichWithContext(text: string): string[] {
  const lower = text.toLowerCase();
  const additions: string[] = [];
  if (/spam|classification|detect/.test(lower)) additions.push('using TF-IDF vectorization and Multinomial Naive Bayes');
  if (/recommendation|recommender/.test(lower)) additions.push('employing collaborative filtering and content-based filtering techniques');
  if (/sentiment|nlp|text/.test(lower)) additions.push('leveraging NLP preprocessing, tokenization, and transformer-based embeddings');
  if (/dashboard|visualization|chart/.test(lower)) additions.push('with interactive data visualization and real-time analytics');
  if (/api|backend|server/.test(lower)) additions.push('with RESTful design, JWT authentication, and PostgreSQL persistence');
  if (/react|frontend|ui/.test(lower)) additions.push('with responsive design, component reusability, and optimized state management');
  if (/ml|machine learning|model/.test(lower)) additions.push('achieving high classification accuracy through rigorous feature engineering and hyperparameter tuning');
  return additions;
}

function pickActionVerb(text: string): string {
  const lower = text.toLowerCase();
  if (/lead|manage|direct/.test(lower)) return 'Spearheaded';
  if (/optim|improve|enhance|speed/.test(lower)) return 'Optimized';
  if (/deploy|launch|release|ship/.test(lower)) return 'Deployed';
  if (/design|architect|plan/.test(lower)) return 'Architected';
  if (/automat|script|pipeline/.test(lower)) return 'Automated';
  if (/integrat|connect|api/.test(lower)) return 'Integrated';
  if (/migrat|move|transfer/.test(lower)) return 'Migrated';
  return 'Developed';
}

function addMetricsIfMissing(text: string): string {
  if (/\d+%|\d+x|\d+ users|\$\d+|reduced|increased|improved/i.test(text)) return text;
  // Append a generic but realistic impact statement
  const impacts = [
    'resulting in a 30% improvement in operational efficiency',
    'reducing processing time by approximately 40%',
    'serving over 1,000 active users with high reliability',
    'achieving a 25% reduction in manual effort',
    'improving system throughput by 35%',
  ];
  const idx = text.length % impacts.length;
  return `${text}, ${impacts[idx]}.`;
}

export function enhanceBulletPoint(input: string): string {
  let cleaned = input.trim().replace(/^[-•●]\s*/, '').trim();
  if (!cleaned) return '';
  if (!cleaned.endsWith('.')) cleaned += '.';

  // Try template matches first
  for (const tmpl of TEMPLATES) {
    const m = cleaned.match(tmpl.match);
    if (m) {
      let result = tmpl.transform(m, cleaned);
      const additions = enrichWithContext(cleaned);
      if (additions.length && !/, using|, leveraging|, employing/.test(result)) {
        result = result.replace(/\.$/, `, ${additions[0]}.`);
      }
      return addMetricsIfMissing(result);
    }
  }

  // Generic enhancement: prepend action verb if missing, enrich, add metrics
  const startsWithVerb = ACTION_VERBS.some((v) => cleaned.toLowerCase().startsWith(v.toLowerCase()));
  let result = cleaned;
  if (!startsWithVerb) {
    const verb = pickActionVerb(cleaned);
    // Lowercase the first word after capitalizing verb
    result = `${verb} ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}`;
  }
  const additions = enrichWithContext(cleaned);
  if (additions.length && !/, using|, leveraging|, employing/.test(result)) {
    result = result.replace(/\.$/, `, ${additions[0]}.`);
  }
  return addMetricsIfMissing(result);
}

export function enhanceProjectSummary(input: string): string {
  return enhanceBulletPoint(input);
}

export function enhanceMultiple(inputs: string[]): string[] {
  return inputs.map((i) => enhanceBulletPoint(i));
}
