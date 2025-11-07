interface StatusBadgeProps {
  status: 'active' | 'calibrating' | 'inactive' | 'pending' | 'completed';
  label?: string;
  pulse?: boolean;
}

export function StatusBadge({ status, label, pulse = false }: StatusBadgeProps) {
  const statusStyles = {
    active: 'status-active',
    calibrating: 'status-calibrating',
    inactive: 'status-inactive',
    pending: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
    completed: 'bg-green-500/20 text-green-400 border-green-500/50',
  };

  const statusLabels = {
    active: 'Active',
    calibrating: 'Calibrating',
    inactive: 'Inactive',
    pending: 'Pending',
    completed: 'Completed',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-2 px-3 py-1 rounded-full
        text-xs font-semibold border
        ${statusStyles[status]}
        ${pulse ? 'animate-pulse-slow' : ''}
      `}
    >
      <span className="w-2 h-2 rounded-full bg-current"></span>
      {label || statusLabels[status]}
    </span>
  );
}
