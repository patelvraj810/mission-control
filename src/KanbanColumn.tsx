import type { Task, ColumnId } from './types';
import { TaskCard } from './TaskCard';

interface KanbanColumnProps {
  column: {
    id: ColumnId;
    title: string;
    color: string;
    icon: string;
  };
  tasks: Task[];
  onMoveTask: (taskId: string, newStatus: ColumnId) => void;
}

export function KanbanColumn({ column, tasks, onMoveTask }: KanbanColumnProps) {
  const statusOrder: ColumnId[] = ['backlog', 'todo', 'in-progress', 'review', 'done'];
  const currentIdx = statusOrder.indexOf(column.id);

  const handleMoveLeft = (taskId: string) => {
    if (currentIdx > 0) {
      onMoveTask(taskId, statusOrder[currentIdx - 1]);
    }
  };

  const handleMoveRight = (taskId: string) => {
    if (currentIdx < statusOrder.length - 1) {
      onMoveTask(taskId, statusOrder[currentIdx + 1]);
    }
  };

  return (
    <div className="flex-1 min-w-[240px] flex flex-col">
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="text-sm">{column.icon}</span>
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">{column.title}</h2>
        <span
          className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: `${column.color}20`,
            color: column.color,
          }}
        >
          {tasks.length}
        </span>
      </div>
      <div
        className="flex-1 flex flex-col gap-2 p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 overflow-y-auto"
        style={{ borderTop: `2px solid ${column.color}` }}
      >
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-xs text-[var(--text-secondary)] opacity-50">
            No tasks
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMoveLeft={currentIdx > 0 ? handleMoveLeft : undefined}
              onMoveRight={currentIdx < statusOrder.length - 1 ? handleMoveRight : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}