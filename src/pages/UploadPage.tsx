import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FileUp, FileText, Loader2, AlertCircle, CheckCircle2, User, Mail, Phone, Linkedin, Github, GraduationCap, Wrench, FolderGit2, Award, Briefcase } from 'lucide-react';
import { useResume } from '../contexts/ResumeContext';
import { parsePdfResume } from '../lib/parser';
import { useNavigate } from 'react-router-dom';

export default function UploadPage() {
  const { resume, setResume, parsing, setParsing, error, setError } = useResume();
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFile = useCallback(async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }
    setParsing(true);
    setError('');
    try {
      const parsed = await parsePdfResume(file);
      setResume(parsed);
    } catch (e: any) {
      setError(`Failed to parse PDF: ${e.message || 'Unknown error'}`);
    } finally {
      setParsing(false);
    }
  }, [setResume, setParsing, setError]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Resume Upload & Parsing</h1>
        <p className="text-slate-400">Upload your PDF resume to extract and analyze all sections automatically.</p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all p-12 text-center ${
          dragOver ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-white/[0.02] hover:border-indigo-500/50 hover:bg-white/[0.04]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />
        {parsing ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-indigo-400 animate-spin" />
            <p className="text-slate-300 font-medium">Parsing your resume...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
              <FileUp className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <p className="text-lg font-semibold text-white">Drop your PDF resume here</p>
              <p className="text-sm text-slate-400 mt-1">or click to browse — PDF files only</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm">{error}</span>
        </motion.div>
      )}

      {/* Parsed results */}
      {resume && !parsing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">Resume Parsed Successfully</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">{resume.wordCount} words</span>
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition"
              >
                View Dashboard →
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <InfoCard icon={User} label="Name" value={resume.name} />
            <InfoCard icon={Mail} label="Email" value={resume.email} />
            <InfoCard icon={Phone} label="Phone" value={resume.phone} />
            <InfoCard icon={Linkedin} label="LinkedIn" value={resume.linkedin} />
            <InfoCard icon={Github} label="GitHub" value={resume.github} />
            <InfoCard icon={FileText} label="File" value={resume.fileName} />
          </div>

          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <ListCard icon={GraduationCap} label="Education" items={resume.education} />
            <ListCard icon={Wrench} label="Skills" items={resume.skills} chips />
            <ListCard icon={FolderGit2} label="Projects" items={resume.projects} />
            <ListCard icon={Award} label="Certifications" items={resume.certifications} />
            <ListCard icon={Briefcase} label="Experience" items={resume.experience} fullWidth />
          </div>
        </motion.div>
      )}

      {!resume && !parsing && !error && (
        <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
          <FileText className="w-4 h-4" />
          <span>No resume loaded yet. Upload a PDF to begin analysis.</span>
        </div>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
      <div className="flex items-center gap-2 text-slate-400 text-xs font-medium uppercase tracking-wide mb-1.5">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <p className="text-white text-sm break-words">{value || <span className="text-slate-600 italic">Not found</span>}</p>
    </div>
  );
}

function ListCard({ icon: Icon, label, items, chips, fullWidth }: { icon: any; label: string; items: string[]; chips?: boolean; fullWidth?: boolean }) {
  return (
    <div className={`p-4 rounded-xl bg-white/[0.03] border border-white/5 ${fullWidth ? 'md:col-span-2' : ''}`}>
      <div className="flex items-center gap-2 text-slate-400 text-xs font-medium uppercase tracking-wide mb-3">
        <Icon className="w-3.5 h-3.5" />
        {label} <span className="text-slate-600">({items.length})</span>
      </div>
      {items.length === 0 ? (
        <p className="text-slate-600 text-sm italic">None detected</p>
      ) : chips ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md bg-indigo-500/15 text-indigo-300 text-xs font-medium border border-indigo-500/20">
              {item}
            </span>
          ))}
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="text-sm text-slate-300 leading-relaxed pl-3 border-l-2 border-indigo-500/30">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
