import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Gauge } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import GaugeComponent from '../components/Gauge';
import ScoreBar from '../components/ScoreBar';
import { FileUp, Briefcase, BarChart3, Target, TrendingUp, AlertTriangle, CheckCircle2, XCircle, Compass } from 'lucide-react';

export default function Dashboard() {
  const { resume, ats, jd, readiness, redFlags, recommendations } = useResume();

  if (!resume) {
    return <EmptyState />;
  }

  const topRole = readiness[0] || null;
  const topRec = recommendations[0] || null;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Career Intelligence Dashboard</h1>
        <p className="text-slate-400">Complete overview of your resume analysis and career readiness.</p>
      </div>

      {/* Top row: scores */}
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card>
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-400 mb-3">ATS Score</p>
            <GaugeComponent value={ats?.total ?? 0} label="/ 100" />
            <p className="text-xs text-slate-500 mt-3">Resume ATS compatibility</p>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-400 mb-3">Job Match</p>
            <GaugeComponent value={jd?.matchPercent ?? 0} label="%" />
            <p className="text-xs text-slate-500 mt-3">
              {jd ? 'Against pasted job description' : 'Paste a JD in Job Match page'}
            </p>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-400 mb-3">Career Readiness</p>
            <GaugeComponent value={topRole?.readiness ?? 0} label="%" />
            <p className="text-xs text-slate-500 mt-3">
              {topRole ? `Best fit: ${topRole.role}` : 'No role data'}
            </p>
          </div>
        </Card>
      </div>

      {/* Predicted role + skill gap summary */}
      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Predicted Role</h2>
          </div>
          {topRole ? (
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  {topRole.role}
                </span>
                <span className="text-sm text-slate-400">{topRole.readiness}% match</span>
              </div>
              <div className="space-y-3">
                {readiness.slice(0, 5).map((r) => (
                  <ScoreBar key={r.role} label={r.role} value={r.readiness} />
                ))}
              </div>
              <Link to="/skill-gap" className="inline-block mt-4 text-sm text-indigo-400 hover:text-indigo-300 font-medium">
                View full skill gap analysis →
              </Link>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">No data available.</p>
          )}
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Missing Skills (Top Role)</h2>
          </div>
          {topRole ? (
            topRole.missingSkills.length ? (
              <div className="flex flex-wrap gap-2">
                {topRole.missingSkills.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-300 text-sm font-medium border border-rose-500/20">
                    {s}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-emerald-400 text-sm font-medium">No missing skills — you're fully ready! 🎉</p>
            )
          ) : (
            <p className="text-slate-500 text-sm">No data available.</p>
          )}
        </Card>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Resume Strengths</h2>
          </div>
          {ats?.strengths.length ? (
            <ul className="space-y-2">
              {ats.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No strengths detected yet.</p>
          )}
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-rose-400" />
            <h2 className="text-lg font-bold text-white">Resume Weaknesses</h2>
          </div>
          {ats?.weaknesses.length ? (
            <ul className="space-y-2">
              {ats.weaknesses.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No major weaknesses detected.</p>
          )}
        </Card>
      </div>

      {/* Red flags + career recs */}
      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Red Flags ({redFlags.length})</h2>
          </div>
          {redFlags.length ? (
            <ul className="space-y-2">
              {redFlags.slice(0, 5).map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className={`w-2 h-2 rounded-full ${f.severity === 'high' ? 'bg-rose-500' : f.severity === 'medium' ? 'bg-amber-500' : 'bg-slate-500'}`} />
                  <span className="text-slate-300">{f.title}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-emerald-400 text-sm font-medium">No red flags detected! 🎉</p>
          )}
          <Link to="/red-flags" className="inline-block mt-4 text-sm text-indigo-400 hover:text-indigo-300 font-medium">
            View all red flags →
          </Link>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-bold text-white">Top Career Recommendation</h2>
          </div>
          {topRec ? (
            <div>
              <p className="text-lg font-bold text-white mb-1">{topRec.role}</p>
              <p className="text-sm text-slate-400 mb-3">Fit score: {topRec.fitScore}%</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {topRec.requiredSkills.slice(0, 6).map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-xs">{s}</span>
                ))}
              </div>
              <Link to="/career" className="inline-block text-sm text-indigo-400 hover:text-indigo-300 font-medium">
                View full career roadmap →
              </Link>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">No recommendations available.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-sm"
    >
      {children}
    </motion.div>
  );
}

function EmptyState() {
  return (
    <div className="max-w-2xl mx-auto text-center py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-6"
      >
        <Gauge className="w-10 h-10 text-indigo-400" />
      </motion.div>
      <h1 className="text-3xl font-bold text-white mb-3">Welcome to Resume Intelligence</h1>
      <p className="text-slate-400 mb-8 max-w-md mx-auto">
        Upload your PDF resume to get an instant ATS score, skill gap analysis, career recommendations, and AI-powered improvement suggestions.
      </p>
      <Link
        to="/upload"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:opacity-90 transition shadow-lg shadow-indigo-500/30"
      >
        <FileUp className="w-5 h-5" />
        Upload Your Resume
      </Link>
    </div>
  );
}
