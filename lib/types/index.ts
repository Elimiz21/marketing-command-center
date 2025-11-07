export interface MarketingAgent {
  id: string;
  name: string;
  role: string;
  model: string;
  channel: string;
  status: 'active' | 'calibrating' | 'inactive';
  mission: string;
  tone: string;
  strengths: string[];
  linked_docs: string[];
  prompt_text: string;
  active_form: string;
  created_at: string;
  updated_at: string;
}

export interface AgentPrompt {
  id: string;
  agent_id: string;
  version: number;
  prompt_text: string;
  optimization_score?: number;
  created_by: string;
  created_at: string;
}

export type WorkflowLane = 'discovery' | 'production' | 'review' | 'launch';

export interface WorkflowTask {
  id: string;
  title: string;
  description: string;
  lane: WorkflowLane;
  owner: string;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  due_date?: string;
  dependencies?: string[];
  deliverables?: string[];
  acceptance_criteria?: string[];
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  title: string;
  doc_type: string;
  content: string;
  owner: string;
  status: 'draft' | 'review' | 'approved';
  tags: string[];
  version: number;
  linked_agents: string[];
  updated_at: string;
}

export interface MarketingMetric {
  id: string;
  metric_name: string;
  value: number;
  target?: number;
  category: string;
  date: string;
  source: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface ContentAsset {
  id: string;
  title: string;
  type: 'blog' | 'video' | 'social' | 'email' | 'ad';
  content: string;
  status: 'draft' | 'scheduled' | 'published';
  channel: string;
  owner: string;
  publish_date?: string;
  performance_data?: Record<string, any>;
  created_at: string;
}

export interface Integration {
  id: string;
  name: string;
  type: 'github' | 'supabase' | 'vercel' | 'openai';
  config: Record<string, any>;
  credentials_id?: string;
  status: 'connected' | 'disconnected' | 'error';
  last_sync?: string;
  created_at: string;
}
