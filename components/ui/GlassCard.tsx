import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`
        backdrop-blur-xl bg-white/10 border border-white/20
        rounded-3xl shadow-2xl p-6
        ${hover ? 'glass-hover cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
