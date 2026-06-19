import { motion } from 'framer-motion';
import { FileDown, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useResume } from '../contexts/ResumeContext';
import { generateReport } from '../lib/reportGenerator';
import { Link } from 'react-router-dom';

export default function ReportPage() {
  const { resume, ats, jd, readiness, redFlags, recommendations } = useResume();
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  if (!resume) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <FileDown className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
        <p className="text-slate-400 mb-6">Upload a PDF resume first to generate a report.</p>
        <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
          Upload Resume
        </Link>
      </div>
    );
  }

  const handleGenerate = () => {
    setGenerating(true);
    setDone(false);
    setTimeout(() => {
      generateReport(resume, ats!, jd, readiness, redFlags, recommendations);
      setGenerating(false);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    }, 800);
  };

  const sections = [
    { name: 'Resume Summary', desc: 'Name, contact, skills, education', available: true },
    { name: 'ATS Analysis', desc: 'Score breakdown & suggestions', available: !!ats },
    { name: 'Job Match Analysis', desc: 'Match %, missing skills, keywords', available: !!jd },
    { name: 'Skill Gap Analysis', desc: 'Readiness across 9 roles', available: readiness.length > 0 },
    { name: 'Red Flags', desc: 'Detected issues & fixes', available: redFlags.length > 0 },
    { name: 'Career Recommendations', desc: 'Paths, certs, projects, roadmap', available: recommendations.length > 0 },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">PDF Report Generation</h1>
        <p className="text-slate-400">Generate a comprehensive downloadable PDF report containing all analysis results.</p>
      </div>

      {/* Report preview */}
      <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
            <FileText className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Resume Analysis Report</h2>
            <p className="text-sm text-slate-400">For {resume.name || 'Candidate'} • {resume.fileName}</p>
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {sections.map((s) => (
            <div key={s.name} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <CheckCircle2 className={`w-4 h-4 ${s.available ? 'text-emerald-400' : 'text-slate-600'}`} />
              <div className="flex-1">
                <p className={`text-sm font-medium ${s.available ? 'text-white' : 'text-slate-500'}`}>{s.name}</p>
                <p className="text-xs text-slate-500">{s.desc}</p>
              </div>
              {!s.available && (
                <span className="text-xs text-slate-600 italic">No data</span>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:opacity-90 transition disabled:opacity-40 flex items-center justify-center gap-2"
        >
          {generating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating PDF...
            </>
          ) : done ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Report Downloaded!
            </>
          ) : (
            <>
              <FileDown className="w-5 h-5" />
              Generate & Download PDF Report
            </>
          )}
        </button>
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <p className="text-sm text-emerald-300">Your PDF report has been downloaded successfully!</p>
        </motion.div>
      )}
    </div>
  );
}
