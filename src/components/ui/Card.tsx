import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  elevated?: boolean;
}

export function Card({ className, glow = false, elevated = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border transition-all duration-200',
        elevated ? 'bg-background-elevated' : 'bg-background-card',
        glow && 'glow-purple border-accent/30',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
