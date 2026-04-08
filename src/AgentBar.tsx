import { AGENTS } from './types';
import { motion } from 'framer-motion';

export function AgentBar() {
  return (
    <div className="flex items-center gap-2 px-6 py-2.5 border-b border-[var(--border)] bg-[var(--bg-secondary)]/50 overflow-x-auto">
      <span className="text-xs text-[var(--text-secondary)] mr-1 whitespace-nowrap">Agents</span>
      {AGENTS.map((agent, i) => (
        <motion.div
          key={agent.id}
          className="flex items-center gap-2 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent-blue)]/30 transition-colors cursor-default"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <span className="text-sm">{agent.emoji}</span>
          <span className="text-xs font-medium text-[var(--text-primary)]">{agent.name}</span>
          <span className="text-[10px] text-[var(--text-secondary)]">{agent.role}</span>
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              agent.status === 'active'
                ? 'bg-[var(--accent-green)] pulse-dot'
                : agent.status === 'idle'
                ? 'bg-[var(--accent-yellow)]'
                : 'bg-[var(--text-secondary)]'
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}