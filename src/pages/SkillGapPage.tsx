import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, ChevronDown, CheckCircle2, XCircle } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import ScoreBar from '../components/ScoreBar';
import { Link } from 'react-router-dom';

export default function SkillGapPage() {
  const { resume, readiness } = useResume();
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!resume) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <BarChart3 className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
        <p className="text-slate-400 mb-6">Upload a PDF resume to analyze your skill gaps across roles.</p>
        <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
          Upload Resume
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Skill Gap Analysis</h1>
        <p className="text-slate-400">Your readiness across 9 technical career roles. Click a role to see missing technologies and skills.</p>
      </div>

      <div className="space-y-3">
        {readiness.map((r, i) => (
          <motion.div
            key={r.role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="rounded-xl bg-white/[0.03] border border-white/5 overflow-hidden"
          >
            <button
              onClick={() => setExpanded(expanded === r.role ? null : r.role)}
              className="w-full p-5 flex items-center gap-4 hover:bg-white/[0.02] transition text-left"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold text-white">{r.role}</span>
                  {r.readiness >= 70 && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/15 text-emerald-300">Best Fit</span>
                  )}
                </div>
                <ScoreBar label="" value={r.readiness} showValue={false} />
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className={`text-2xl font-bold ${r.readiness >= 70 ? 'text-emerald-400' : r.readiness >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {r.readiness}%
                </span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${expanded === r.role ? 'rotate-180' : ''}`} />
              </div>
            </button>

            <AnimatePresence>
              {expanded === r.role && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 grid md:grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-sm font-semibold text-white">Matched Skills ({r.matchedSkills.length})</h3>
                      </div>
                      {r.matchedSkills.length ? (
                        <div className="flex flex-wrap gap-2">
                          {r.matchedSkills.map((s) => (
                            <span key={s} className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 text-xs font-medium border border-emerald-500/15">
                              {s}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-500 text-sm">No matched skills.</p>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <h3 className="text-sm font-semibold text-white">Missing Technologies ({r.missingTech.length})</h3>
                      </div>
                      {r.missingTech.length ? (
                        <div className="flex flex-wrap gap-2">
                          {r.missingTech.map((s) => (
                            <span key={s} className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-300 text-xs font-medium border border-rose-500/15">
                              {s}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-emerald-400 text-sm font-medium">No missing skills! 🎉</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
