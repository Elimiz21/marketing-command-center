import Link from 'next/link';
import { Users, Workflow, FileText, BarChart3, Sparkles, Settings } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 backdrop-blur-xl bg-white/5 border-r border-white/10 p-6">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <Sparkles className="w-8 h-8 text-holographic-cyan" />
          <div>
            <div className="font-bold text-white text-lg">Marketing</div>
            <div className="text-xs text-slate-400">Command Center</div>
          </div>
        </Link>

        <nav className="space-y-2">
          <NavItem href="/dashboard" icon={<BarChart3 className="w-5 h-5" />} label="Overview" />
          <NavItem href="/dashboard/agents" icon={<Users className="w-5 h-5" />} label="AI Agents" />
          <NavItem href="/dashboard/workflow" icon={<Workflow className="w-5 h-5" />} label="Workflow" />
          <NavItem href="/dashboard/documents" icon={<FileText className="w-5 h-5" />} label="Documents" />
          <NavItem href="/dashboard/content" icon={<Sparkles className="w-5 h-5" />} label="Content Studio" />
          <NavItem href="/dashboard/integrations" icon={<Settings className="w-5 h-5" />} label="Integrations" />
        </nav>

        <div className="mt-12 p-4 rounded-2xl bg-gradient-to-br from-holographic-cyan/20 to-holographic-green/20 border border-holographic-cyan/30">
          <div className="text-sm font-semibold text-white mb-1">System Status</div>
          <div className="text-xs text-slate-300">All systems operational</div>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-xs text-green-400">Live</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}
