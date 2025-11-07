'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { Workflow as WorkflowIcon, Plus, Clock } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  owner: string;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
}

interface Lane {
  id: string;
  name: string;
  description: string;
  color: string;
  tasks: Task[];
}

const initialLanes: Lane[] = [
  {
    id: 'discovery',
    name: 'Discovery',
    description: 'Research & upstream inputs',
    color: 'from-blue-500/20 to-blue-600/20',
    tasks: [
      {
        id: '1',
        title: 'Enterprise go-to-market positioning',
        owner: 'Isabella Chen',
        status: 'in_progress',
        priority: 'high',
        dueDate: '2025-11-10',
      },
      {
        id: '2',
        title: 'Compliance review for AI agent onboarding',
        owner: 'Dr. Rafael Cortez',
        status: 'pending',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'production',
    name: 'In Production',
    description: 'Active execution with sprints',
    color: 'from-holographic-cyan/20 to-holographic-green/20',
    tasks: [
      {
        id: '3',
        title: 'Apple-style marketing site refresh',
        owner: 'Noah Patel',
        status: 'in_progress',
        priority: 'high',
        dueDate: '2025-11-12',
      },
      {
        id: '4',
        title: 'Supabase analytics warehouse',
        owner: 'Maya Gomez',
        status: 'in_progress',
        priority: 'high',
      },
    ],
  },
  {
    id: 'review',
    name: 'Review & QA',
    description: 'Creative, compliance & technical QA',
    color: 'from-amber-500/20 to-amber-600/20',
    tasks: [
      {
        id: '5',
        title: 'Agent prompt governance playbook',
        owner: 'Lena Alvarez',
        status: 'in_progress',
        priority: 'medium',
      },
      {
        id: '6',
        title: 'Omni-channel performance dashboard',
        owner: 'Caleb Okoye',
        status: 'pending',
        priority: 'high',
      },
    ],
  },
  {
    id: 'launch',
    name: 'Launch & Lifecycle',
    description: 'Deployments & optimization loops',
    color: 'from-green-500/20 to-green-600/20',
    tasks: [
      {
        id: '7',
        title: 'Founders beta concierge programme',
        owner: 'Amina Yusuf',
        status: 'in_progress',
        priority: 'high',
      },
      {
        id: '8',
        title: 'Influencer trust and safety partnership',
        owner: 'Harper Singh',
        status: 'completed',
        priority: 'medium',
      },
    ],
  },
];

export default function WorkflowPage() {
  const [lanes, setLanes] = useState<Lane[]>(initialLanes);

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold holographic-text mb-2 flex items-center gap-3">
              <WorkflowIcon className="w-10 h-10" />
              4-Lane Workflow Board
            </h1>
            <p className="text-slate-400">
              Manage tasks across Discovery → Production → Review → Launch
            </p>
          </div>
          <GlassButton variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </GlassButton>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {lanes.map((lane) => (
            <div key={lane.id} className="p-4 rounded-2xl glass-panel text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {lane.tasks.length}
              </div>
              <div className="text-xs text-slate-400">{lane.name}</div>
            </div>
          ))}
        </div>

        {/* Workflow Lanes */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {lanes.map((lane) => (
            <div key={lane.id}>
              {/* Lane Header */}
              <div className={`p-4 rounded-t-3xl bg-gradient-to-br ${lane.color} border border-white/20`}>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {lane.name}
                </h3>
                <p className="text-xs text-slate-300">{lane.description}</p>
              </div>

              {/* Lane Tasks */}
              <div className="space-y-3 p-4 backdrop-blur-xl bg-white/5 border-x border-b border-white/10 rounded-b-3xl min-h-[400px]">
                {lane.tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}

                {/* Add Task Button */}
                <button className="w-full p-3 rounded-xl border-2 border-dashed border-white/20 text-slate-400 hover:border-white/40 hover:text-white transition-all duration-200 text-sm">
                  + Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const priorityColors = {
    low: 'border-slate-500/50 text-slate-400',
    medium: 'border-blue-500/50 text-blue-400',
    high: 'border-amber-500/50 text-amber-400',
    urgent: 'border-red-500/50 text-red-400',
  };

  return (
    <div className="p-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all cursor-grab active:cursor-grabbing">
      <div className="flex justify-between items-start mb-3">
        <StatusBadge status={task.status} />
        <span className={`px-2 py-1 rounded-lg border text-xs font-semibold ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <h4 className="text-white font-semibold mb-2 text-sm">{task.title}</h4>

      <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
        <div className="w-6 h-6 rounded-full bg-holographic-cyan/30 flex items-center justify-center text-white">
          {task.owner.split(' ').map(n => n[0]).join('')}
        </div>
        <span>{task.owner}</span>
      </div>

      {task.dueDate && (
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock className="w-3 h-3" />
          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
        </div>
      )}
    </div>
  );
}
