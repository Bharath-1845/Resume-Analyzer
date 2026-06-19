import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ResumeProvider } from './contexts/ResumeContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import ATSPage from './pages/ATSPage';
import JobMatchPage from './pages/JobMatchPage';
import SkillGapPage from './pages/SkillGapPage';
import EnhancerPage from './pages/EnhancerPage';
import CareerPage from './pages/CareerPage';
import RedFlagsPage from './pages/RedFlagsPage';
import ReportPage from './pages/ReportPage';

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg bg-white/5 text-white">
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Resume Intelligence
          </span>
          <div className="w-9" />
        </div>

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/ats" element={<ATSPage />} />
            <Route path="/job-match" element={<JobMatchPage />} />
            <Route path="/skill-gap" element={<SkillGapPage />} />
            <Route path="/enhancer" element={<EnhancerPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/red-flags" element={<RedFlagsPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ResumeProvider>
  );
}
