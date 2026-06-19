import { motion } from 'framer-motion';
import { ShieldCheck, Lightbulb } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import GaugeComponent from '../components/Gauge';
import ScoreBar from '../components/ScoreBar';
import { Link } from 'react-router-dom';

export default function ATSPage() {
  const { resume, ats } = useResume();

  if (!resume || !ats) {
    return <NoResume />;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">ATS Analysis</h1>
        <p className="text-slate-400">Detailed breakdown of your resume's Applicant Tracking System compatibility.</p>
      </div>

      {/* Overall score */}
      <div className="grid md:grid-cols-2 gap-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center justify-center"
        >
          <p className="text-sm text-slate-400 mb-3">Overall ATS Score</p>
          <GaugeComponent value={ats.total} size={180} label="/ 100" />
          <p className="text-sm text-slate-500 mt-4">
            {ats.total >= 70 ? 'Excellent! Your resume is ATS-friendly.' : ats.total >= 40 ? 'Decent, but needs improvement.' : 'Your resume needs significant work.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-white/[0.03] border border-white/5"
        >
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Category Breakdown</h2>
          </div>
          <div className="space-y-4">
            {ats.categories.map((cat) => (
              <div key={cat.name}>
                <ScoreBar label={`${cat.name} (${cat.weight}% weight)`} value={cat.score} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Category details */}
      <div className="space-y-4 mb-6">
        {ats.categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-5 rounded-xl bg-white/[0.03] border border-white/5"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-white">{cat.name}</h3>
              <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                cat.score >= 70 ? 'bg-emerald-500/15 text-emerald-300' : cat.score >= 40 ? 'bg-amber-500/15 text-amber-300' : 'bg-rose-500/15 text-rose-300'
              }`}>
                {cat.score}/100
              </span>
            </div>
            <ul className="space-y-1.5">
              {cat.notes.map((note, j) => (
                <li key={j} className="text-sm text-slate-400 flex items-start gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${note.includes('missing') || note.includes('short') || note.includes('few') ? 'bg-rose-400' : 'bg-emerald-400'}`} />
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-indigo-500/20">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">Improvement Suggestions</h2>
        </div>
        {ats.suggestions.length ? (
          <ul className="space-y-3">
            {ats.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-emerald-400 text-sm font-medium">No suggestions — your resume looks great! 🎉</p>
        )}
      </div>
    </div>
  );
}

function NoResume() {
  return (
    <div className="max-w-md mx-auto text-center py-20">
      <ShieldCheck className="w-12 h-12 text-slate-600 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
      <p className="text-slate-400 mb-6">Upload a PDF resume to run the ATS analysis.</p>
      <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
        Upload Resume
      </Link>
    </div>
  );
}
