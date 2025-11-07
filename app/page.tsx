import Link from "next/link";
import { Sparkles, BarChart3, Users, FileText, Workflow, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-6">
            <Sparkles className="w-4 h-4 text-holographic-cyan" />
            <span className="text-sm text-slate-300">Marketing Command Center v1.0</span>
          </div>

          <h1 className="text-6xl font-bold mb-4 holographic-text">
            Marketing Command Center
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            World-class AI-powered marketing operations platform. Manage your entire
            marketing workflow, AI agents, content, and analytics with Apple-inspired elegance.
          </p>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl glass-panel glass-hover text-white font-semibold"
          >
            <Zap className="w-5 h-5" />
            Launch Command Center
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            icon={<Users className="w-8 h-8 text-holographic-cyan" />}
            title="11 AI Agents"
            description="Manage your entire marketing team of specialized AI agents with editable prompts and optimization"
          />
          <FeatureCard
            icon={<Workflow className="w-8 h-8 text-holographic-green" />}
            title="4-Lane Workflow"
            description="Visual kanban board for Discovery, Production, Review, and Launch phases"
          />
          <FeatureCard
            icon={<FileText className="w-8 h-8 text-holographic-amber" />}
            title="Documentation Hub"
            description="Centralized knowledge base with rich editing and AI-powered content generation"
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8 text-holographic-purple" />}
            title="Real-time Analytics"
            description="Live KPIs, performance metrics, and launch readiness tracking"
          />
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-holographic-cyan" />}
            title="AI Content Studio"
            description="Generate and optimize marketing content with GPT-4/5 integration"
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-holographic-green" />}
            title="Integrations"
            description="GitHub, Supabase, Vercel, and OpenAI fully integrated"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard label="AI Agents" value="11" />
          <StatCard label="Workflow Lanes" value="4" />
          <StatCard label="Core Documents" value="6" />
          <StatCard label="Launch Ready" value="82%" />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: {
  icon: React.ReactNode;
  title: string;
  description: string
}) {
  return (
    <div className="p-6 rounded-3xl glass-panel glass-hover animate-slide-up">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-6 rounded-2xl glass-panel text-center">
      <div className="text-3xl font-bold holographic-text mb-1">{value}</div>
      <div className="text-sm text-slate-400">{label}</div>
    </div>
  );
}
