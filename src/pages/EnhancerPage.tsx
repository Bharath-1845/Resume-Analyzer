import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2, Copy, Check, ArrowRight } from 'lucide-react';
import { enhanceBulletPoint } from '../lib/aiEnhancer';

const EXAMPLES = [
  'Built spam detection project.',
  'Made a website for college',
  'Worked on machine learning model',
  'Created a chatbot',
  'Used Python to analyze data',
];

export default function EnhancerPage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const enhance = () => {
    if (!input.trim()) return;
    const lines = input.split('\n').filter((l) => l.trim());
    const enhanced = lines.map((l) => enhanceBulletPoint(l)).join('\n');
    setOutput(enhanced);
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">AI Resume Enhancer</h1>
        <p className="text-slate-400">Transform weak bullet points into professional, achievement-driven resume language with action verbs and metrics.</p>
      </div>

      {/* Example */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-indigo-500/20 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-semibold text-white">Example Transformation</span>
        </div>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/15">
            <p className="text-rose-300/70 text-xs mb-1">Before</p>
            <p className="text-slate-300">"Built spam detection project."</p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
            <p className="text-emerald-300/70 text-xs mb-1">After</p>
            <p className="text-slate-200">{enhanceBulletPoint('Built spam detection project.')}</p>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="mb-4">
        <label className="text-sm font-medium text-slate-300 mb-2 block">Your resume bullet points (one per line)</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste weak bullet points here, one per line..."
          rows={6}
          className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 resize-y"
        />
      </div>

      {/* Quick examples */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs text-slate-500 self-center">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => setInput(ex)}
            className="px-3 py-1 rounded-md bg-white/5 text-slate-400 text-xs hover:bg-white/10 hover:text-white transition"
          >
            {ex}
          </button>
        ))}
      </div>

      <button
        onClick={enhance}
        disabled={!input.trim()}
        className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6"
      >
        <Wand2 className="w-5 h-5" />
        Enhance Bullet Points
      </button>

      {/* Output */}
      {output && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-white">Enhanced Output</span>
              </div>
              <button
                onClick={copy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs font-medium hover:bg-white/10 transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="space-y-3">
              {output.split('\n').map((line, i) => (
                <p key={i} className="text-sm text-slate-200 leading-relaxed pl-3 border-l-2 border-emerald-500/40">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
