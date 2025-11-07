import { ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function GlassButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}: GlassButtonProps) {
  const variants = {
    primary: 'bg-holographic-cyan/20 text-holographic-cyan border-holographic-cyan/50',
    secondary: 'bg-white/10 text-white border-white/30',
    success: 'bg-holographic-green/20 text-holographic-green border-holographic-green/50',
    danger: 'bg-red-500/20 text-red-400 border-red-500/50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        backdrop-blur-xl border rounded-xl font-semibold
        transition-all duration-200
        hover:brightness-110 hover:scale-105
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
