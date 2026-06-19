import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, XCircle, Lightbulb, Loader2, BarChart3 } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import { matchJobDescription } from '../lib/jdMatcher';
import GaugeComponent from '../components/Gauge';
import { Link } from 'react-router-dom';

const SAMPLE_JD = `We are seeking a Full Stack Developer with 3+ years of experience. 
Required skills: JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, REST APIs, Git, Docker. 
Experience with AWS, CI/CD pipelines, and GraphQL is a plus. 
The candidate should have strong knowledge of HTML, CSS, and modern frontend frameworks. 
Responsibilities include building scalable microservices, implementing authentication, and optimizing database performance.`;

export default function JobMatchPage() {
  const { resume, jd, setJd } = useResume();
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);

  if (!resume) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
        <p className="text-slate-400 mb-6">Upload a PDF resume first to match against job descriptions.</p>
        <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
          Upload Resume
        </Link>
      </div>
    );
  }

  const runMatch = () => {
    if (!jdText.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const result = matchJobDescription(resume, jdText);
      setJd(result);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Job Description Matching</h1>
        <p className="text-slate-400">Paste a job description to see how well your resume matches using TF-IDF cosine similarity and skill overlap.</p>
      </div>

      {/* JD input */}
      <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 mb-6">
        <label className="text-sm font-medium text-slate-300 mb-2 block">Paste Job Description</label>
        <textarea
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          placeholder="Paste the full job description here..."
          rows={8}
          className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 resize-y"
        />
        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={runMatch}
            disabled={!jdText.trim() || loading}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            Analyze Match
          </button>
          <button
            onClick={() => { setJdText(SAMPLE_JD); }}
            className="px-4 py-2.5 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition"
          >
            Use Sample JD
          </button>
        </div>
      </div>

      {/* Results */}
      {jd && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid md:grid-cols-3 gap-5 mb-6">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center">
              <p className="text-sm text-slate-400 mb-3">Match Percentage</p>
              <GaugeComponent value={jd.matchPercent} label="%" />
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col justify-center">
              <p className="text-sm text-slate-400 mb-1">Cosine Similarity</p>
              <p className="text-3xl font-bold text-white">{(jd.cosineSimilarity * 100).toFixed(1)}%</p>
              <p className="text-xs text-slate-500 mt-1">TF-IDF text similarity</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col justify-center">
              <p className="text-sm text-slate-400 mb-1">Skills Coverage</p>
              <p className="text-3xl font-bold text-white">
                {jd.matchingSkills.length}/{jd.matchingSkills.length + jd.missingSkills.length}
              </p>
              <p className="text-xs text-slate-500 mt-1">Required skills matched</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-6">
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/15">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-bold text-white">Matching Skills ({jd.matchingSkills.length})</h2>
              </div>
              {jd.matchingSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {jd.matchingSkills.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 text-sm font-medium border border-emerald-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No matching skills found.</p>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/15">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-rose-400" />
                <h2 className="text-lg font-bold text-white">Missing Skills ({jd.missingSkills.length})</h2>
              </div>
              {jd.missingSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {jd.missingSkills.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-sm font-medium border border-rose-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-emerald-400 text-sm font-medium">No missing skills! 🎉</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/15">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white">Missing Keywords</h2>
              </div>
              {jd.missingKeywords.length ? (
                <div className="flex flex-wrap gap-2">
                  {jd.missingKeywords.map((k) => (
                    <span key={k} className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 text-xs font-medium border border-amber-500/15">
                      {k}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-emerald-400 text-sm font-medium">All keywords covered! 🎉</p>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/15">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-bold text-white">Suggested Keywords to Add</h2>
              </div>
              {jd.suggestedKeywords.length ? (
                <div className="flex flex-wrap gap-2">
                  {jd.suggestedKeywords.map((k) => (
                    <span key={k} className="px-2.5 py-1 rounded-md bg-indigo-500/15 text-indigo-300 text-xs font-medium border border-indigo-500/20">
                      {k}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-emerald-400 text-sm font-medium">No additional keywords needed! 🎉</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
