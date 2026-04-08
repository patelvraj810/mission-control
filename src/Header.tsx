import { Plus, Radio, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  onAddTask: () => void;
  taskCount: number;
}

export function Header({ onAddTask, taskCount }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="flex items-center gap-3">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Mission Control
          </h1>
        </motion.div>
        <div className="flex items-center gap-1.5 ml-4 px-2.5 py-1 rounded-full bg-[var(--accent-green)]/10 border border-[var(--accent-green)]/20">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)] pulse-dot" />
          <span className="text-xs font-medium text-[var(--accent-green)]">Live</span>
        </div>
        <span className="text-xs text-[var(--text-secondary)] ml-1">
          {taskCount} tasks
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)]">
          <Radio size={14} className="text-[var(--accent-blue)]" />
          <span className="text-xs text-[var(--text-secondary)]">Revenue Target</span>
          <span className="text-sm font-semibold text-[var(--accent-green)]">$12,500</span>
          <span className="text-xs text-[var(--text-secondary)]">/ $50K MRR</span>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-blue)] hover:bg-[var(--accent-blue)]/80 text-white text-sm font-medium transition-colors"
        >
          <Plus size={14} />
          Add Task
        </button>
      </div>
    </header>
  );
}