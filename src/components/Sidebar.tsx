import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, FileUp, ShieldCheck, Briefcase, BarChart3,
  Sparkles, Compass, AlertTriangle, FileDown, ScanLine,
} from 'lucide-react';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Upload & Parse', icon: FileUp },
  { to: '/ats', label: 'ATS Analysis', icon: ShieldCheck },
  { to: '/job-match', label: 'Job Match', icon: Briefcase },
  { to: '/skill-gap', label: 'Skill Gap', icon: BarChart3 },
  { to: '/enhancer', label: 'AI Enhancer', icon: Sparkles },
  { to: '/career', label: 'Career Engine', icon: Compass },
  { to: '/red-flags', label: 'Red Flags', icon: AlertTriangle },
  { to: '/report', label: 'PDF Report', icon: FileDown },
];

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="w-64 shrink-0 bg-slate-950/80 backdrop-blur-xl border-r border-white/5 flex flex-col h-full">
      <div className="px-6 py-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <ScanLine className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">Resume</h1>
            <h1 className="text-sm font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent leading-tight">Intelligence</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-white border border-indigo-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : ''}`} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-white/5">
        <p className="text-[11px] text-slate-600 leading-relaxed">
          AI-powered resume analysis & career intelligence platform.
        </p>
      </div>
    </aside>
  );
}
