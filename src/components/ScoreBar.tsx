// Horizontal score bar with label and value
import { motion } from 'framer-motion';

interface ScoreBarProps {
  label: string;
  value: number; // 0-100
  max?: number;
  suffix?: string;
  showValue?: boolean;
}

export default function ScoreBar({ label, value, suffix = '%', showValue = true }: ScoreBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const color = clamped >= 70 ? 'from-emerald-500 to-emerald-400' : clamped >= 40 ? 'from-amber-500 to-amber-400' : 'from-rose-500 to-rose-400';

  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{label}</span>
        {showValue && (
          <span className="text-sm font-semibold text-white tabular-nums">
            {Math.round(clamped)}{suffix}
          </span>
        )}
      </div>
      <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
