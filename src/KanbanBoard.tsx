import type { Task, ColumnId } from './types';
import { COLUMNS } from './types';
import { KanbanColumn } from './KanbanColumn';

interface KanbanBoardProps {
  tasks: Task[];
  onMoveTask: (taskId: string, newStatus: ColumnId) => void;
}

export function KanbanBoard({ tasks, onMoveTask }: KanbanBoardProps) {
  return (
    <div className="flex-1 flex gap-4 p-4 overflow-x-auto">
      {COLUMNS.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.id);
        return (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={columnTasks}
            onMoveTask={onMoveTask}
          />
        );
      })}
    </div>
  );
}