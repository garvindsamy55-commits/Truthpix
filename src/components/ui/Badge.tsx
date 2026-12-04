import React from 'react';
import { AssessmentOutcome } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ShieldCheck, Sparkles, AlertTriangle, HelpCircle, Layers } from 'lucide-react';

interface BadgeProps {
  outcome?: AssessmentOutcome;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'slate';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Badge({ outcome, variant, size = 'md', icon = true, className, children }: BadgeProps) {
  // If outcome is provided, map automatically
  if (outcome) {
    switch (outcome) {
      case 'LIKELY_AUTHENTIC':
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 font-medium rounded-full bg-status-success/10 text-status-success border border-status-success/30 px-2.5 py-0.5 text-xs',
              size === 'lg' && 'text-sm px-3.5 py-1',
              className
            )}
          >
            {icon && <ShieldCheck className="w-3.5 h-3.5" />}
            {children || 'Likely Authentic'}
          </span>
        );
      case 'LIKELY_AI_GENERATED':
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 font-medium rounded-full bg-accent/15 text-accent-highlight border border-accent/40 px-2.5 py-0.5 text-xs shadow-sm shadow-accent/20',
              size === 'lg' && 'text-sm px-3.5 py-1',
              className
            )}
          >
            {icon && <Sparkles className="w-3.5 h-3.5" />}
            {children || 'Likely AI-Generated'}
          </span>
        );
      case 'POSSIBLY_MANIPULATED':
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 font-medium rounded-full bg-status-warning/15 text-status-warning border border-status-warning/35 px-2.5 py-0.5 text-xs',
              size === 'lg' && 'text-sm px-3.5 py-1',
              className
            )}
          >
            {icon && <AlertTriangle className="w-3.5 h-3.5" />}
            {children || 'Possibly Manipulated'}
          </span>
        );
      case 'AI_EDITED':
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 font-medium rounded-full bg-purple-900/30 text-purple-300 border border-purple-500/40 px-2.5 py-0.5 text-xs',
              size === 'lg' && 'text-sm px-3.5 py-1',
              className
            )}
          >
            {icon && <Layers className="w-3.5 h-3.5" />}
            {children || 'AI-Edited'}
          </span>
        );
      case 'INCONCLUSIVE':
      default:
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 font-medium rounded-full bg-slate-800/60 text-slate-300 border border-slate-700 px-2.5 py-0.5 text-xs',
              size === 'lg' && 'text-sm px-3.5 py-1',
              className
            )}
          >
            {icon && <HelpCircle className="w-3.5 h-3.5" />}
            {children || 'Inconclusive'}
          </span>
        );
    }
  }

  const variantStyles = {
    success: 'bg-status-success/10 text-status-success border-status-success/30',
    warning: 'bg-status-warning/15 text-status-warning border-status-warning/35',
    danger: 'bg-status-danger/15 text-status-danger border-status-danger/35',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    purple: 'bg-accent/15 text-accent-highlight border-accent/40',
    slate: 'bg-slate-800/80 text-slate-300 border-border',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full border px-2.5 py-0.5 text-xs',
        variant ? variantStyles[variant] : variantStyles.slate,
        size === 'sm' && 'text-[11px] px-2 py-0.2',
        size === 'lg' && 'text-sm px-3.5 py-1',
        className
      )}
    >
      {children}
    </span>
  );
}
