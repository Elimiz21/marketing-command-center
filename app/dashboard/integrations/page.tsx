'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { Settings, Github, Database, Zap, Sparkles } from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode;
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: string;
  description: string;
}

const integrations: Integration[] = [
  {
    id: '1',
    name: 'GitHub',
    type: 'Version Control',
    icon: <Github className="w-8 h-8" />,
    status: 'connected',
    lastSync: '2 minutes ago',
    description: 'Repository sync, commit tracking, PR management',
  },
  {
    id: '2',
    name: 'Supabase',
    type: 'Database',
    icon: <Database className="w-8 h-8" />,
    status: 'connected',
    lastSync: 'Just now',
    description: 'Real-time data sync, authentication, storage',
  },
  {
    id: '3',
    name: 'Vercel',
    type: 'Deployment',
    icon: <Zap className="w-8 h-8" />,
    status: 'connected',
    lastSync: '5 minutes ago',
    description: 'Auto-deployment, preview URLs, analytics',
  },
  {
    id: '4',
    name: 'OpenAI',
    type: 'AI Services',
    icon: <Sparkles className="w-8 h-8" />,
    status: 'connected',
    lastSync: '1 minute ago',
    description: 'GPT-4/5 for prompt optimization and content generation',
  },
];

export default function IntegrationsPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold holographic-text mb-2 flex items-center gap-3">
            <Settings className="w-10 h-10" />
            Integrations
          </h1>
          <p className="text-slate-400">
            Manage connections to GitHub, Supabase, Vercel, and OpenAI
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-holographic-green mb-1">4</div>
            <div className="text-sm text-slate-400">Connected</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-slate-400 mb-1">0</div>
            <div className="text-sm text-slate-400">Pending</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-red-400 mb-1">0</div>
            <div className="text-sm text-slate-400">Errors</div>
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {integrations.map((integration) => (
            <GlassCard key={integration.id}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-holographic-cyan">
                    {integration.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{integration.name}</h3>
                    <div className="text-sm text-slate-400">{integration.type}</div>
                  </div>
                </div>
                <StatusBadge
                  status={integration.status === 'connected' ? 'active' : integration.status === 'disconnected' ? 'inactive' : 'pending'}
                  label={integration.status === 'connected' ? 'Connected' : integration.status}
                />
              </div>

              <p className="text-sm text-slate-300 mb-4">{integration.description}</p>

              {integration.lastSync && (
                <div className="text-xs text-slate-500 mb-4">
                  Last synced: {integration.lastSync}
                </div>
              )}

              <div className="flex gap-3">
                <GlassButton size="sm" variant="secondary" className="flex-1">
                  Configure
                </GlassButton>
                <GlassButton size="sm" variant="primary" className="flex-1">
                  Test Connection
                </GlassButton>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* API Keys Section */}
        <GlassCard className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">Environment Variables</h3>
          <div className="space-y-3">
            <EnvVar name="NEXT_PUBLIC_SUPABASE_URL" value="••••••••••••••••" status="configured" />
            <EnvVar name="OPENAI_API_KEY" value="••••••••••••••••" status="configured" />
            <EnvVar name="GITHUB_ACCESS_TOKEN" value="••••••••••••••••" status="configured" />
            <EnvVar name="VERCEL_TOKEN" value="••••••••••••••••" status="configured" />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function EnvVar({ name, value, status }: { name: string; value: string; status: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
      <div>
        <div className="text-sm font-mono text-white">{name}</div>
        <div className="text-xs font-mono text-slate-500">{value}</div>
      </div>
      <StatusBadge status="active" label={status} />
    </div>
  );
}
