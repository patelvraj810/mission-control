import type { ActivityEntry } from './types';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ArrowRight, MessageSquare, AlertTriangle, UserPlus, CheckCircle } from 'lucide-react';

interface ActivityFeedProps {
  entries: ActivityEntry[];
}

const actionIcons: Record<string, React.ReactNode> = {
  moved: <ArrowRight size={12} />,
  commented: <MessageSquare size={12} />,
  assigned: <UserPlus size={12} />,
  unblocked: <CheckCircle size={12} />,
  flagged: <AlertTriangle size={12} />,
  created: <Activity size={12} />,
};

const actionColors: Record<string, string> = {
  moved: 'var(--accent-blue)',
  commented: 'var(--accent-purple)',
  assigned: 'var(--accent-green)',
  unblocked: 'var(--accent-green)',
  flagged: 'var(--accent-red)',
  created: 'var(--accent-blue)',
};

export function ActivityFeed({ entries }: ActivityFeedProps) {
  return (
    <div className="w-72 border-l border-[var(--border)] bg-[var(--bg-secondary)]/30 flex flex-col">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
        <Activity size={14} className="text-[var(--accent-blue)]" />
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">Activity</h2>
        <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-blue)]/10 text-[var(--accent-blue)]">
          Live
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <AnimatePresence>
          {entries.length === 0 ? (
            <div className="text-xs text-[var(--text-secondary)] text-center py-8 opacity-50">
              No activity yet
            </div>
          ) : (
            entries.map((entry, i) => (
              <motion.div
                key={`${entry.timestamp.getTime()}-${i}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-2 p-2 rounded-lg bg-[var(--bg-card)]/50 border border-[var(--border)]/50"
              >
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `${actionColors[entry.action] || 'var(--accent-blue)'}15`,
                    color: actionColors[entry.action] || 'var(--accent-blue)',
                  }}
                >
                  {actionIcons[entry.action] || <Activity size={12} />}
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-primary)]">
                    <span className="font-medium">{entry.agent}</span>
                    <span className="text-[var(--text-secondary)]"> {entry.action}</span>
                  </div>
                  {entry.detail && (
                    <div className="text-[10px] text-[var(--text-secondary)] truncate">
                      {entry.detail}
                    </div>
                  )}
                  <div className="text-[9px] text-[var(--text-secondary)] opacity-50 mt-0.5">
                    {timeAgo(entry.timestamp)}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function timeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 10) return 'just now';
  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  return `${hours}h ago`;
}