import { MetricCard } from '@/components/ui/MetricCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { BarChart3, Users, Zap, TrendingUp, Activity, Target } from 'lucide-react';
import { mockMetrics } from '@/lib/data/mock-data';

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold holographic-text mb-2">
            Marketing Command Center
          </h1>
          <p className="text-slate-400">
            Real-time overview of your marketing operations
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            label="Launch Readiness"
            value={82}
            suffix="%"
            trend={6}
            icon={<Target className="w-5 h-5" />}
          />
          <MetricCard
            label="Active Initiatives"
            value={14}
            trend={3}
            icon={<Activity className="w-5 h-5" />}
          />
          <MetricCard
            label="Content Velocity"
            value={36}
            suffix="/week"
            trend={4}
            icon={<Zap className="w-5 h-5" />}
          />
          <MetricCard
            label="AI Agents Active"
            value={9}
            suffix="/11"
            icon={<Users className="w-5 h-5" />}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-holographic-green" />
              Performance Trend
            </h3>
            <div className="h-64 flex items-center justify-center text-slate-400">
              Chart visualization placeholder (use Recharts in production)
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-holographic-cyan" />
              Channel Performance
            </h3>
            <div className="space-y-3">
              <ChannelBar channel="Paid Social" value={3.6} target={4.0} />
              <ChannelBar channel="Organic Content" value={4.8} target={4.5} />
              <ChannelBar channel="Partnerships" value={5.2} target={5.0} />
              <ChannelBar channel="Referrals" value={6.1} target={6.0} />
            </div>
          </GlassCard>
        </div>

        {/* Quick Actions */}
        <GlassCard>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickActionButton label="Create Task" href="/dashboard/workflow" />
            <QuickActionButton label="Generate Content" href="/dashboard/content" />
            <QuickActionButton label="View Agents" href="/dashboard/agents" />
            <QuickActionButton label="Analytics" href="/dashboard/analytics" />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function ChannelBar({ channel, value, target }: { channel: string; value: number; target: number }) {
  const percentage = (value / target) * 100;
  const color = percentage >= 100 ? 'bg-holographic-green' : percentage >= 80 ? 'bg-holographic-amber' : 'bg-holographic-cyan';

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-slate-300">{channel}</span>
        <span className="text-white font-semibold">{value} ROI</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}

function QuickActionButton({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 text-center"
    >
      <div className="text-sm font-semibold text-white">{label}</div>
    </a>
  );
}
