import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: number;
  icon?: ReactNode;
  suffix?: string;
}

export function MetricCard({ label, value, trend, icon, suffix = '' }: MetricCardProps) {
  const getTrendIcon = () => {
    if (!trend) return <Minus className="w-4 h-4" />;
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    return <TrendingDown className="w-4 h-4 text-red-400" />;
  };

  const getTrendColor = () => {
    if (!trend) return 'text-slate-400';
    return trend > 0 ? 'text-green-400' : 'text-red-400';
  };

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 glass-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm text-slate-400">{label}</div>
        {icon && <div className="text-holographic-cyan">{icon}</div>}
      </div>

      <div className="flex items-end gap-3">
        <div className="text-4xl font-bold holographic-text">
          {value}{suffix}
        </div>

        {trend !== undefined && (
          <div className={`flex items-center gap-1 mb-1 ${getTrendColor()}`}>
            {getTrendIcon()}
            <span className="text-sm font-semibold">
              {Math.abs(trend)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
