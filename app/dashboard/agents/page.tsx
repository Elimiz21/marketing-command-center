'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { Users, Edit, Sparkles } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  role: string;
  model: string;
  channel: string;
  status: 'active' | 'calibrating' | 'inactive';
  mission: string;
  strengths: string[];
  linkedDocs: string[];
}

const agents: Agent[] = [
  {
    id: '1',
    name: 'Orchestrator/Producer',
    role: 'Lead Agent',
    model: 'gpt-4o',
    channel: 'Cross-Channel',
    status: 'active',
    mission: 'Plan weekly sprints, collect deliverables, validate QA, and hand off to next agent',
    strengths: ['Project management', 'QA validation', 'Handoff coordination'],
    linkedDocs: ['All documents'],
  },
  {
    id: '2',
    name: 'Brand & Messaging Strategist',
    role: 'Strategist',
    model: 'gpt-5-strategist',
    channel: 'Brand & Executive Comms',
    status: 'active',
    mission: 'Define narrative, positioning, and messaging architecture',
    strengths: ['Storytelling', 'Messaging architecture', 'Crisis narrative'],
    linkedDocs: ['DOC-1', 'DOC-6'],
  },
  {
    id: '3',
    name: 'SEO & Content Lead',
    role: 'Content Specialist',
    model: 'gpt-4o',
    channel: 'Content & SEO',
    status: 'active',
    mission: 'Plan and ship search-driven content and programmatic SEO',
    strengths: ['SEO optimization', 'Long-form content', 'Programmatic SEO'],
    linkedDocs: ['DOC-2'],
  },
  {
    id: '4',
    name: 'Video & Social Creative',
    role: 'Creative Director',
    model: 'gpt-4o-creativity',
    channel: 'Video & Social',
    status: 'active',
    mission: 'Produce YouTube long-form and daily Shorts/TikTok content',
    strengths: ['Video scripting', 'Hook creation', 'Social content'],
    linkedDocs: ['DOC-3', 'DOC-5'],
  },
  {
    id: '5',
    name: 'Social Media Manager',
    role: 'Community Manager',
    model: 'gpt-4o',
    channel: 'Social Platforms',
    status: 'active',
    mission: 'Schedule, post, and engage across all social platforms',
    strengths: ['Social scheduling', 'Community engagement', 'Performance tracking'],
    linkedDocs: ['DOC-5'],
  },
  {
    id: '6',
    name: 'PR & Partnerships',
    role: 'Media Relations',
    model: 'gpt-4o',
    channel: 'Media & Partnerships',
    status: 'active',
    mission: 'Own media and creator relations, pitch data stories',
    strengths: ['Media pitching', 'Creator outreach', 'Partnership development'],
    linkedDocs: ['DOC-6'],
  },
  {
    id: '7',
    name: 'Growth/Experimentation',
    role: 'Growth Engineer',
    model: 'gpt-4o-growth',
    channel: 'Paid Media & Lifecycle',
    status: 'active',
    mission: 'Run experiments on landing pages, pricing, and onboarding',
    strengths: ['A/B testing', 'CRO', 'Funnel optimization'],
    linkedDocs: ['DOC-2', 'DOC-4'],
  },
  {
    id: '8',
    name: 'Marketing Automation',
    role: 'Automation Specialist',
    model: 'gpt-4o',
    channel: 'Automation & Lifecycle',
    status: 'active',
    mission: 'Design email/in-app journeys with segmentation',
    strengths: ['Email automation', 'Journey mapping', 'Segmentation'],
    linkedDocs: ['DOC-2'],
  },
  {
    id: '9',
    name: 'Community Manager',
    role: 'Community Lead',
    model: 'gpt-4o',
    channel: 'Discord & Reddit',
    status: 'calibrating',
    mission: 'Launch and moderate Discord/Reddit, drive UGC',
    strengths: ['Community moderation', 'Event planning', 'UGC cultivation'],
    linkedDocs: ['DOC-5'],
  },
  {
    id: '10',
    name: 'ASO Specialist',
    role: 'Mobile Optimization',
    model: 'gpt-4o',
    channel: 'App Stores',
    status: 'inactive',
    mission: 'Prepare App Store/Play listings and keywords',
    strengths: ['App Store Optimization', 'Keyword research', 'ASO strategy'],
    linkedDocs: ['DOC-3'],
  },
  {
    id: '11',
    name: 'Analytics & Insights',
    role: 'Data Analyst',
    model: 'gpt-4o-analytics',
    channel: 'Data & Intelligence',
    status: 'active',
    mission: 'Build dashboards and weekly insights memos',
    strengths: ['Dashboard creation', 'Data analysis', 'Forecasting'],
    linkedDocs: ['DOC-4'],
  },
];

export default function AgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold holographic-text mb-2 flex items-center gap-3">
              <Users className="w-10 h-10" />
              AI Marketing Agents
            </h1>
            <p className="text-slate-400">
              Manage your team of 11 specialized AI marketing agents
            </p>
          </div>
          <div className="flex gap-3">
            <GlassButton variant="primary">
              <Sparkles className="w-4 h-4 mr-2" />
              Optimize All
            </GlassButton>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-holographic-green mb-1">9</div>
            <div className="text-sm text-slate-400">Active</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-holographic-amber mb-1">1</div>
            <div className="text-sm text-slate-400">Calibrating</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-slate-400 mb-1">1</div>
            <div className="text-sm text-slate-400">Inactive</div>
          </div>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <GlassCard key={agent.id} hover className="cursor-pointer" onClick={() => setSelectedAgent(agent)}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{agent.name}</h3>
                  <div className="text-sm text-slate-400">{agent.role}</div>
                </div>
                <StatusBadge status={agent.status} />
              </div>

              <div className="mb-4">
                <div className="text-xs text-slate-500 mb-1">Model</div>
                <div className="text-sm text-holographic-cyan font-mono">{agent.model}</div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-slate-500 mb-1">Channel</div>
                <div className="text-sm text-slate-300">{agent.channel}</div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-slate-500 mb-2">Mission</div>
                <div className="text-sm text-slate-300 line-clamp-2">{agent.mission}</div>
              </div>

              <div className="flex flex-wrap gap-2">
                {agent.strengths.slice(0, 2).map((strength, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-lg bg-white/5 text-xs text-slate-400"
                  >
                    {strength}
                  </span>
                ))}
                {agent.strengths.length > 2 && (
                  <span className="px-2 py-1 rounded-lg bg-white/5 text-xs text-slate-400">
                    +{agent.strengths.length - 2} more
                  </span>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <GlassButton size="sm" className="w-full">
                  <Edit className="w-3 h-3 mr-2" />
                  Edit Prompt
                </GlassButton>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Agent Detail Modal (placeholder) */}
        {selectedAgent && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-8"
               onClick={() => setSelectedAgent(null)}>
            <GlassCard className="max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-2xl font-bold text-white mb-4">{selectedAgent.name}</h2>
              <p className="text-slate-300 mb-6">{selectedAgent.mission}</p>
              <GlassButton variant="secondary" onClick={() => setSelectedAgent(null)}>Close</GlassButton>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
