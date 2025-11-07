-- Marketing Agents Table
CREATE TABLE IF NOT EXISTS marketing_agents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  model VARCHAR(100) NOT NULL,
  channel VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'inactive' CHECK (status IN ('active', 'calibrating', 'inactive')),
  mission TEXT NOT NULL,
  tone TEXT,
  strengths TEXT[] DEFAULT '{}',
  linked_docs TEXT[] DEFAULT '{}',
  prompt_text TEXT NOT NULL,
  active_form TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Agent Prompts with Versioning
CREATE TABLE IF NOT EXISTS agent_prompts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_id UUID REFERENCES marketing_agents(id) ON DELETE CASCADE,
  version INTEGER NOT NULL DEFAULT 1,
  prompt_text TEXT NOT NULL,
  optimization_score DECIMAL(5,2),
  created_by VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(agent_id, version)
);

-- Workflow Tasks (4-lane system)
CREATE TABLE IF NOT EXISTS workflow_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  lane VARCHAR(20) NOT NULL CHECK (lane IN ('discovery', 'production', 'review', 'launch')),
  owner VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'blocked')),
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  due_date TIMESTAMP WITH TIME ZONE,
  dependencies TEXT[] DEFAULT '{}',
  deliverables TEXT[] DEFAULT '{}',
  acceptance_criteria TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Documentation Library
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  doc_type VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  owner VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'approved')),
  tags TEXT[] DEFAULT '{}',
  version INTEGER DEFAULT 1,
  linked_agents TEXT[] DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Analytics & Metrics
CREATE TABLE IF NOT EXISTS marketing_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  metric_name VARCHAR(255) NOT NULL,
  value DECIMAL(12,2) NOT NULL,
  target DECIMAL(12,2),
  category VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  source VARCHAR(255),
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Content Assets
CREATE TABLE IF NOT EXISTS content_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('blog', 'video', 'social', 'email', 'ad')),
  content TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'published')),
  channel VARCHAR(100) NOT NULL,
  owner VARCHAR(255) NOT NULL,
  publish_date TIMESTAMP WITH TIME ZONE,
  performance_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Integrations
CREATE TABLE IF NOT EXISTS integrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('github', 'supabase', 'vercel', 'openai')),
  config JSONB NOT NULL,
  credentials_id UUID,
  status VARCHAR(20) DEFAULT 'disconnected' CHECK (status IN ('connected', 'disconnected', 'error')),
  last_sync TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_agents_status ON marketing_agents(status);
CREATE INDEX idx_tasks_lane ON workflow_tasks(lane);
CREATE INDEX idx_tasks_status ON workflow_tasks(status);
CREATE INDEX idx_tasks_owner ON workflow_tasks(owner);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_metrics_date ON marketing_metrics(date);
CREATE INDEX idx_content_status ON content_assets(status);
CREATE INDEX idx_integrations_type ON integrations(type);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers
CREATE TRIGGER update_agents_updated_at BEFORE UPDATE ON marketing_agents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON workflow_tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
