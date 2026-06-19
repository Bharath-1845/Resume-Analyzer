import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, Wrench } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import { Link } from 'react-router-dom';

const SEVERITY_CONFIG = {
  high: { color: 'rose', icon: AlertCircle, bg: 'bg-rose-500/5', border: 'border-rose-500/20', text: 'text-rose-300', dot: 'bg-rose-500' },
  medium: { color: 'amber', icon: AlertTriangle, bg: 'bg-amber-500/5', border: 'border-amber-500/20', text: 'text-amber-300', dot: 'bg-amber-500' },
  low: { color: 'slate', icon: Info, bg: 'bg-slate-500/5', border: 'border-slate-500/20', text: 'text-slate-300', dot: 'bg-slate-500' },
};

export default function RedFlagsPage() {
  const { resume, redFlags } = useResume();

  if (!resume) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <AlertTriangle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
        <p className="text-slate-400 mb-6">Upload a PDF resume to detect red flags.</p>
        <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
          Upload Resume
        </Link>
      </div>
    );
  }

  const high = redFlags.filter((f) => f.severity === 'high');
  const medium = redFlags.filter((f) => f.severity === 'medium');
  const low = redFlags.filter((f) => f.severity === 'low');

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Resume Red Flag Detector</h1>
        <p className="text-slate-400">Automated detection of issues that could hurt your chances with recruiters and ATS systems.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/15 text-center">
          <p className="text-3xl font-bold text-rose-400">{high.length}</p>
          <p className="text-xs text-slate-400 mt-1">High Severity</p>
        </div>
        <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/15 text-center">
          <p className="text-3xl font-bold text-amber-400">{medium.length}</p>
          <p className="text-xs text-slate-400 mt-1">Medium Severity</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-500/5 border border-slate-500/15 text-center">
          <p className="text-3xl font-bold text-slate-400">{low.length}</p>
          <p className="text-xs text-slate-400 mt-1">Low Severity</p>
        </div>
      </div>

      {redFlags.length === 0 ? (
        <div className="p-8 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-center">
          <p className="text-lg font-semibold text-emerald-400">No red flags detected! 🎉</p>
          <p className="text-sm text-slate-400 mt-1">Your resume looks clean and professional.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {redFlags.map((flag, i) => {
            const cfg = SEVERITY_CONFIG[flag.severity];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`p-5 rounded-xl ${cfg.bg} border ${cfg.border}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg ${cfg.bg} border ${cfg.border} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 ${cfg.text}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white">{flag.title}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                        {flag.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{flag.description}</p>
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-white/[0.03] border border-white/5">
                      <Wrench className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-300"><span className="text-emerald-400 font-medium">Fix: </span>{flag.fix}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
