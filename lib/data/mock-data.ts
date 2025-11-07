import { MarketingAgent, WorkflowTask, MarketingMetric } from '../types';

export const mockAgents: MarketingAgent[] = [
  {
    id: '1',
    name: 'Aurora',
    role: 'Chief Narrative Strategist',
    model: 'gpt-5-strategist',
    channel: 'Brand & Executive Comms',
    status: 'active',
    mission: 'Crafts high-level messaging and positioning across touchpoints',
    tone: 'Confident, compassionate, premium',
    strengths: ['Storytelling', 'Messaging architecture', 'Crisis narrative'],
    linked_docs: ['DOC-1', 'DOC-6'],
    prompt_text: 'You are Aurora, the Chief Narrative Strategist...',
    active_form: 'Crafting brand narrative',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  // Add more mock agents as needed
];

export const mockTasks: WorkflowTask[] = [
  {
    id: '1',
    title: 'Enterprise go-to-market positioning',
    description: 'Research and develop positioning for enterprise customers',
    lane: 'discovery',
    owner: 'Isabella Chen',
    status: 'in_progress',
    priority: 'high',
    acceptance_criteria: ['Market research complete', 'Positioning doc approved'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Apple-style marketing site refresh',
    description: 'Redesign main marketing site with glassmorphism',
    lane: 'production',
    owner: 'Noah Patel',
    status: 'in_progress',
    priority: 'high',
    due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockMetrics: MarketingMetric[] = [
  {
    id: '1',
    metric_name: 'Launch Readiness',
    value: 82,
    target: 100,
    category: 'readiness',
    date: new Date().toISOString().split('T')[0],
    source: 'internal',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    metric_name: 'Active Initiatives',
    value: 14,
    category: 'campaigns',
    date: new Date().toISOString().split('T')[0],
    source: 'internal',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    metric_name: 'Content Velocity',
    value: 36,
    target: 40,
    category: 'content',
    date: new Date().toISOString().split('T')[0],
    source: 'internal',
    created_at: new Date().toISOString(),
  },
];
