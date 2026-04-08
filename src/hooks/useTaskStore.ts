import { useState, useCallback } from 'react';
import type { Task, ColumnId, ActivityEntry } from '../types';
import { COLUMNS, AGENTS, INITIAL_TASKS } from '../types';

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const ACTIONS = ['moved', 'commented', 'assigned', 'unblocked', 'flagged'] as const;
const DETAILS: Record<string, string[]> = {
  moved: ['→ in-progress', '→ review', '→ done', 'back to todo'],
  commented: ['Needs review', 'Blocked on API', 'Almost done', 'PR ready'],
  assigned: ['to self', 'to Max', 'to Nova', 'to Atlas'],
  unblocked: ['API key obtained', 'Design approved', 'Spec clarified'],
  flagged: ['Deadline at risk', 'Scope creep', 'Dependencies missing'],
};

let taskCounter = INITIAL_TASKS.length;

export function useTaskStore() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [activityFeed, setActivityFeed] = useState<ActivityEntry[]>([]);

  const moveTask = useCallback((taskId: string, newStatus: ColumnId) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === taskId
          ? { ...t, status: newStatus, updatedAt: new Date() }
          : t
      )
    );
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const entry: ActivityEntry = {
        timestamp: new Date(),
        agent: task.assignee?.name || 'System',
        action: 'moved',
        detail: `${task.title.slice(0, 30)} → ${COLUMNS.find(c => c.id === newStatus)?.title}`,
      };
      setActivityFeed(prev => [entry, ...prev].slice(0, 50));
    }
  }, [tasks]);

  const simulateActivity = useCallback(() => {
    const action = randomItem([...ACTIONS]);
    const agent = randomItem(AGENTS.filter(a => a.status === 'active'));
    const detail = randomItem(DETAILS[action] || ['...']);

    const entry: ActivityEntry = {
      timestamp: new Date(),
      agent: agent.name,
      action,
      detail,
    };

    setActivityFeed(prev => [entry, ...prev].slice(0, 50));
  }, []);

  const simulateTaskMove = useCallback(() => {
    setTasks(prev => {
      const movable = prev.filter(t => t.status !== 'done' && t.status !== 'in-progress');
      if (movable.length === 0) return prev;
      const task = randomItem(movable);
      const nextStatus: Record<ColumnId, ColumnId> = {
        backlog: 'todo',
        todo: 'in-progress',
        'in-progress': 'review',
        review: 'done',
        done: 'done',
      };
      return prev.map(t =>
        t.id === task.id
          ? { ...t, status: nextStatus[t.status], updatedAt: new Date() }
          : t
      );
    });
  }, []);

  const addTask = useCallback((title: string, priority: Task['priority'], status: ColumnId = 'backlog') => {
    taskCounter++;
    const newTask: Task = {
      id: `TASK-${String(taskCounter).padStart(3, '0')}`,
      title,
      description: 'New task created from Mission Control',
      status,
      priority,
      tags: ['new'],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTasks(prev => [...prev, newTask]);
    setActivityFeed(prev => [
      { timestamp: new Date(), agent: 'Eleven', action: 'created', detail: title.slice(0, 40) },
      ...prev,
    ].slice(0, 50));
  }, []);

  return {
    tasks,
    activityFeed,
    moveTask,
    simulateActivity,
    simulateTaskMove,
    addTask,
  };
}