import { motion } from 'framer-motion';
import { Compass, Award, FolderGit2, Map, CheckCircle2, Target } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import { Link } from 'react-router-dom';

export default function CareerPage() {
  const { resume, recommendations } = useResume();

  if (!resume) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <Compass className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Resume Loaded</h2>
        <p className="text-slate-400 mb-6">Upload a PDF resume to get personalized career recommendations.</p>
        <Link to="/upload" className="px-5 py-2.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition">
          Upload Resume
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Career Recommendation Engine</h1>
        <p className="text-slate-400">Personalized career paths, required skills, certifications, project ideas, and learning roadmaps based on your profile.</p>
      </div>

      <div className="space-y-6">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{rec.role}</h2>
                  <p className="text-xs text-slate-400">Career path #{i + 1}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-2xl font-bold ${rec.fitScore >= 70 ? 'text-emerald-400' : rec.fitScore >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {rec.fitScore}%
                </p>
                <p className="text-xs text-slate-500">fit score</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Required skills */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm font-semibold text-white">Required Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {rec.requiredSkills.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-white/5 text-slate-300 text-xs font-medium border border-white/10">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-white">Recommended Certifications</h3>
                </div>
                <ul className="space-y-1.5">
                  {rec.certifications.map((c) => (
                    <li key={c} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project ideas */}
            <div className="mt-5">
              <div className="flex items-center gap-2 mb-3">
                <FolderGit2 className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">Project Ideas</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                {rec.projectIdeas.map((p, j) => (
                  <div key={j} className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-xs text-slate-300 leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Roadmap */}
            <div className="mt-5">
              <div className="flex items-center gap-2 mb-3">
                <Map className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-white">Learning Roadmap</h3>
              </div>
              <div className="flex flex-col md:flex-row gap-3">
                {rec.roadmap.map((phase, j) => (
                  <div key={j} className="flex-1 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 relative">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold flex items-center justify-center">
                        {j + 1}
                      </span>
                      <span className="text-sm font-semibold text-white">{phase.phase}</span>
                    </div>
                    <ul className="space-y-1">
                      {phase.tasks.map((t) => (
                        <li key={t} className="text-xs text-slate-400 flex items-start gap-1.5">
                          <span className="text-purple-400 mt-0.5">→</span>
                          {t}
                        </li>
                      ))}
                    </ul>
                    {j < rec.roadmap.length - 1 && (
                      <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 text-purple-500/40">→</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
