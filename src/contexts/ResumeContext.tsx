import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ParsedResume, ATSResult, JDMatchResult, RoleReadiness, RedFlag, CareerRecommendation } from '../lib/types';
import { analyzeATS } from '../lib/ats';
import { analyzeSkillGap, generateCareerRecommendations, detectRedFlags } from '../lib/careerEngine';

interface ResumeContextValue {
  resume: ParsedResume | null;
  setResume: (r: ParsedResume | null) => void;
  ats: ATSResult | null;
  jd: JDMatchResult | null;
  setJd: (j: JDMatchResult | null) => void;
  readiness: RoleReadiness[];
  redFlags: RedFlag[];
  recommendations: CareerRecommendation[];
  recompute: () => void;
  parsing: boolean;
  setParsing: (b: boolean) => void;
  error: string;
  setError: (e: string) => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<ParsedResume | null>(null);
  const [jd, setJd] = useState<JDMatchResult | null>(null);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState('');

  const [ats, setAts] = useState<ATSResult | null>(null);
  const [readiness, setReadiness] = useState<RoleReadiness[]>([]);
  const [redFlags, setRedFlags] = useState<RedFlag[]>([]);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);

  const recompute = useCallback(() => {
    setAts((prev) => {
      if (!resume) return null;
      const result = analyzeATS(resume);
      setRedFlags(detectRedFlags(resume, result));
      return result;
    });
    setReadiness(() => {
      if (!resume) return [];
      const r = analyzeSkillGap(resume);
      setRecommendations(generateCareerRecommendations(resume, r));
      return r;
    });
  }, [resume]);

  const setResume = useCallback((r: ParsedResume | null) => {
    setResumeState(r);
    if (r) {
      const result = analyzeATS(r);
      setAts(result);
      setRedFlags(detectRedFlags(r, result));
      const rd = analyzeSkillGap(r);
      setReadiness(rd);
      setRecommendations(generateCareerRecommendations(r, rd));
    } else {
      setAts(null);
      setReadiness([]);
      setRedFlags([]);
      setRecommendations([]);
    }
  }, []);

  return (
    <ResumeContext.Provider
      value={{ resume, setResume, ats, jd, setJd, readiness, redFlags, recommendations, recompute, parsing, setParsing, error, setError }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
