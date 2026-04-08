import type { Task } from './types';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, AlertTriangle, Flame, ArrowUp, Minus } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onMoveLeft?: (taskId: string) => void;
  onMoveRight?: (taskId: string) => void;
}

const priorityConfig: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  critical: { icon: <AlertTriangle size={12} />, color: 'var(--accent-red)', label: 'Critical' },
  high: { icon: <Flame size={12} />, color: 'var(--accent-orange)', label: 'High' },
  medium: { icon: <ArrowUp size={12} />, color: 'var(--accent-yellow)', label: 'Medium' },
  low: { icon: <Minus size={12} />, color: 'var(--text-secondary)', label: 'Low' },
};

export function TaskCard({ task, onMoveLeft, onMoveRight }: TaskCardProps) {
  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const subtasksDone = task.subtasks?.filter((s: { done: boolean }) => s.done).length ?? 0;
  const subtasksTotal = task.subtasks?.length ?? 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="card-enter group relative p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent-blue)]/30 transition-all cursor-default"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <span className="text-[10px] font-mono text-[var(--text-secondary)]">{task.id}</span>
        <div className="flex items-center gap-1" style={{ color: priority.color }}>
          {priority.icon}
          <span className="text-[10px] font-medium">{priority.label}</span>
        </div>
      </div>

      <h3 className="text-sm font-medium text-[var(--text-primary)] leading-snug mb-1">
        {task.title}
      </h3>

      {task.description && (
        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-2">
          {task.description}
        </p>
      )}

      {subtasksTotal > 0 && (
        <div className="mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-[var(--text-secondary)]">
              {subtasksDone}/{subtasksTotal} subtasks
            </span>
            <span className="text-[10px] text-[var(--text-secondary)]">
              {Math.round((subtasksDone / subtasksTotal) * 100)}%
            </span>
          </div>
          <div className="w-full h-1 rounded-full bg-[var(--border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-green)] transition-all duration-300"
              style={{ width: `${(subtasksDone / subtasksTotal) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {task.assignee && (
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
              style={{ backgroundColor: `${task.assignee.color}30`, color: task.assignee.color }}
              title={task.assignee.name}
            >
              {task.assignee.emoji}
            </div>
          )}
          <div className="flex flex-wrap gap-1">
            {task.tags.slice(0, 2).map((tag: string) => (
              <span
                key={tag}
                className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--accent-purple)]/10 text-[var(--accent-purple)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {onMoveLeft && (
            <button
              onClick={() => onMoveLeft(task.id)}
              className="p-1 rounded hover:bg-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              title="Move left"
            >
              <ChevronLeft size={12} />
            </button>
          )}
          {onMoveRight && (
            <button
              onClick={() => onMoveRight(task.id)}
              className="p-1 rounded hover:bg-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              title="Move right"
            >
              <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-1.5 text-[9px] text-[var(--text-secondary)] opacity-60">
        {timeAgo(task.updatedAt)}
      </div>
    </motion.div>
  );
}

function timeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}