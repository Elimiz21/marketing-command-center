'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { FileText, Search, Plus, Download } from 'lucide-react';
import { GlassButton } from '@/components/ui/GlassButton';

interface Doc {
  id: string;
  title: string;
  owner: string;
  status: 'draft' | 'review' | 'approved';
  tags: string[];
  updatedAt: string;
}

const documents: Doc[] = [
  {
    id: '1',
    title: 'North Star Narrative & Product Truths',
    owner: 'Isabella Chen',
    status: 'approved',
    tags: ['Messaging', 'Brand'],
    updatedAt: '2025-11-05',
  },
  {
    id: '2',
    title: 'Lifecycle Marketing Blueprint',
    owner: 'Amina Yusuf',
    status: 'review',
    tags: ['Lifecycle', 'Automation'],
    updatedAt: '2025-11-06',
  },
  {
    id: '3',
    title: 'Apple Experience Design System',
    owner: 'Noah Patel',
    status: 'draft',
    tags: ['Design', 'UI', 'Accessibility'],
    updatedAt: '2025-11-04',
  },
  {
    id: '4',
    title: 'Paid Media Scaling Brief',
    owner: 'Harper Singh',
    status: 'review',
    tags: ['Paid', 'Acquisition'],
    updatedAt: '2025-11-06',
  },
  {
    id: '5',
    title: 'Content Studio SOPs',
    owner: 'Gianni Russo',
    status: 'approved',
    tags: ['Content', 'Production'],
    updatedAt: '2025-11-05',
  },
  {
    id: '6',
    title: 'Analyst & PR Response Playbook',
    owner: 'Lena Alvarez',
    status: 'draft',
    tags: ['PR', 'Crisis'],
    updatedAt: '2025-11-07',
  },
];

export default function DocumentsPage() {
  const statusMap = {
    draft: 'pending',
    review: 'calibrating',
    approved: 'completed',
  } as const;

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold holographic-text mb-2 flex items-center gap-3">
              <FileText className="w-10 h-10" />
              Documentation Hub
            </h1>
            <p className="text-slate-400">
              Centralized knowledge base with 6 core documents
            </p>
          </div>
          <div className="flex gap-3">
            <GlassButton variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export All
            </GlassButton>
            <GlassButton variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              New Document
            </GlassButton>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search documents..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-holographic-cyan/50"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">
              {documents.filter(d => d.status === 'approved').length}
            </div>
            <div className="text-sm text-slate-400">Approved</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-amber-400 mb-1">
              {documents.filter(d => d.status === 'review').length}
            </div>
            <div className="text-sm text-slate-400">In Review</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">
              {documents.filter(d => d.status === 'draft').length}
            </div>
            <div className="text-sm text-slate-400">Draft</div>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <GlassCard key={doc.id} hover className="cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-holographic-cyan/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-holographic-cyan" />
                </div>
                <StatusBadge
                  status={statusMap[doc.status]}
                  label={doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{doc.title}</h3>

              <div className="text-sm text-slate-400 mb-4">
                Owner: <span className="text-slate-300">{doc.owner}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {doc.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-lg bg-white/5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="text-xs text-slate-500">
                Updated {new Date(doc.updatedAt).toLocaleDateString()}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
