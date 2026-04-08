import { useEffect, useRef } from 'react';
import { useTaskStore } from './hooks/useTaskStore';
import { Header } from './Header';
import { AgentBar } from './AgentBar';
import { KanbanBoard } from './KanbanBoard';
import { ActivityFeed } from './ActivityFeed';
import { AddTaskModal } from './AddTaskModal';
import { useState } from 'react';

export function App() {
  const store = useTaskStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Simulate real-time activity every 4-8 seconds
    const scheduleNext = () => {
      const delay = 4000 + Math.random() * 4000;
      intervalRef.current = setTimeout(() => {
        const roll = Math.random();
        if (roll < 0.4) {
          store.simulateActivity();
        } else if (roll < 0.55) {
          store.simulateTaskMove();
        } else {
          store.simulateActivity();
        }
        scheduleNext();
      }, delay);
    };
    scheduleNext();
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0f]">
      <Header onAddTask={() => setShowAddModal(true)} taskCount={store.tasks.length} />
      <AgentBar />
      <div className="flex flex-1 overflow-hidden">
        <KanbanBoard
          tasks={store.tasks}
          onMoveTask={store.moveTask}
        />
        <ActivityFeed entries={store.activityFeed} />
      </div>
      {showAddModal && (
        <AddTaskModal
          onAdd={(title, priority) => {
            store.addTask(title, priority as any);
            setShowAddModal(false);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}