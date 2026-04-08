export interface Agent {
  id: string;
  name: string;
  emoji: string;
  role: string;
  status: 'active' | 'idle' | 'offline';
  color: string;
  currentTask?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'critical' | 'high' | 'medium' | 'low';
  assignee?: Agent;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  subtasks?: { title: string; done: boolean }[];
  activityLog?: ActivityEntry[];
}

export interface ActivityEntry {
  timestamp: Date;
  agent: string;
  action: string;
  detail?: string;
}

export type ColumnId = 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';

export const COLUMNS: { id: ColumnId; title: string; color: string; icon: string }[] = [
  { id: 'backlog', title: 'Backlog', color: '#6b7280', icon: '📦' },
  { id: 'todo', title: 'To Do', color: '#4f6ef7', icon: '📋' },
  { id: 'in-progress', title: 'In Progress', color: '#f59e0b', icon: '⚡' },
  { id: 'review', title: 'Review', color: '#8b5cf6', icon: '🔍' },
  { id: 'done', title: 'Done', color: '#10b981', icon: '✅' },
];

export const AGENTS: Agent[] = [
  { id: 'eleven', name: 'Eleven', emoji: '🦊', role: 'Ops Lead', status: 'active', color: '#4f6ef7' },
  { id: 'max', name: 'Max', emoji: '🐆', role: 'Developer', status: 'active', color: '#f59e0b' },
  { id: 'nova', name: 'Nova', emoji: '🦉', role: 'Researcher', status: 'active', color: '#8b5cf6' },
  { id: 'ghost', name: 'Ghost', emoji: '👻', role: 'Security', status: 'idle', color: '#6b7280' },
  { id: 'atlas', name: 'Atlas', emoji: '🤖', role: 'Automation', status: 'active', color: '#10b981' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'TASK-001',
    title: 'Build auth flow for dental portal',
    description: 'Implement OAuth2 + magic link login for patients',
    status: 'in-progress',
    priority: 'critical',
    assignee: AGENTS[1],
    tags: ['auth', 'frontend'],
    createdAt: new Date(Date.now() - 86400000 * 2),
    updatedAt: new Date(),
    subtasks: [
      { title: 'OAuth2 provider setup', done: true },
      { title: 'Magic link email', done: true },
      { title: 'Session management', done: false },
      { title: 'HIPAA audit log', done: false },
    ],
    activityLog: [
      { timestamp: new Date(Date.now() - 3600000), agent: 'Max', action: 'moved', detail: 'todo → in-progress' },
      { timestamp: new Date(Date.now() - 7200000), agent: 'Eleven', action: 'assigned', detail: 'to Max' },
    ],
  },
  {
    id: 'TASK-002',
    title: 'Design appointment scheduling UI',
    description: 'Figma-to-code for the booking calendar component',
    status: 'todo',
    priority: 'high',
    assignee: AGENTS[1],
    tags: ['frontend', 'calendar'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    id: 'TASK-003',
    title: 'Competitor analysis: dental SaaS',
    description: 'Map Dentrix, Curve Dental, Ace Dental features + pricing',
    status: 'review',
    priority: 'high',
    assignee: AGENTS[2],
    tags: ['research', 'competitive'],
    createdAt: new Date(Date.now() - 86400000 * 3),
    updatedAt: new Date(Date.now() - 1800000),
    activityLog: [
      { timestamp: new Date(Date.now() - 1800000), agent: 'Nova', action: 'moved', detail: 'in-progress → review' },
      { timestamp: new Date(Date.now() - 86400000), agent: 'Nova', action: 'started' },
    ],
  },
  {
    id: 'TASK-004',
    title: 'Setup Twilio voice pipeline',
    description: 'Configure inbound call handling + STT/TTS integration',
    status: 'in-progress',
    priority: 'critical',
    assignee: AGENTS[4],
    tags: ['voice', 'infrastructure'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(),
    subtasks: [
      { title: 'Twilio number provisioning', done: true },
      { title: 'Deepgram STT config', done: true },
      { title: 'ElevenLabs TTS config', done: false },
      { title: 'Call routing logic', done: false },
    ],
  },
  {
    id: 'TASK-005',
    title: 'Write cold outreach sequence',
    description: '5-touch email sequence for dental practice owners',
    status: 'backlog',
    priority: 'medium',
    assignee: AGENTS[0],
    tags: ['outreach', 'copy'],
    createdAt: new Date(Date.now() - 86400000 * 4),
    updatedAt: new Date(Date.now() - 86400000 * 2),
  },
  {
    id: 'TASK-006',
    title: 'Database schema for patients',
    description: 'Prisma schema with HIPAA-compliant fields',
    status: 'done',
    priority: 'high',
    assignee: AGENTS[1],
    tags: ['database', 'backend'],
    createdAt: new Date(Date.now() - 86400000 * 5),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: 'TASK-007',
    title: 'Security audit: API endpoints',
    description: 'Pen test all exposed routes, check auth middleware',
    status: 'todo',
    priority: 'critical',
    assignee: AGENTS[3],
    tags: ['security', 'audit'],
    createdAt: new Date(Date.now() - 86400000 * 2),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: 'TASK-008',
    title: 'Revenue model documentation',
    description: 'Map SaaS pricing tiers + per-seat model',
    status: 'backlog',
    priority: 'low',
    assignee: AGENTS[2],
    tags: ['strategy', 'docs'],
    createdAt: new Date(Date.now() - 86400000 * 3),
    updatedAt: new Date(Date.now() - 86400000 * 2),
  },
  {
    id: 'TASK-009',
    title: 'Deploy staging environment',
    description: 'Setup Railway staging with preview deploys',
    status: 'todo',
    priority: 'medium',
    assignee: AGENTS[4],
    tags: ['devops', 'infrastructure'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 43200000),
  },
  {
    id: 'TASK-010',
    title: 'Landing page v2',
    description: 'Redesign with dental-specific hero + social proof',
    status: 'backlog',
    priority: 'medium',
    assignee: AGENTS[1],
    tags: ['frontend', 'marketing'],
    createdAt: new Date(Date.now() - 86400000 * 6),
    updatedAt: new Date(Date.now() - 86400000 * 3),
  },
  {
    id: 'TASK-011',
    title: 'Stripe integration for subscriptions',
    description: 'Webhook handlers + customer portal setup',
    status: 'todo',
    priority: 'high',
    assignee: AGENTS[1],
    tags: ['payments', 'backend'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 7200000),
  },
  {
    id: 'TASK-012',
    title: 'Agent heartbeat monitoring',
    description: 'Real-time agent status dashboard with uptime tracking',
    status: 'in-progress',
    priority: 'medium',
    assignee: AGENTS[4],
    tags: ['monitoring', 'infrastructure'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(),
  },
];