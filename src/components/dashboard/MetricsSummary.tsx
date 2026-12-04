import React from 'react';
import { UserStats } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Sparkles, ShieldCheck, AlertTriangle, HelpCircle, HardDrive, Key } from 'lucide-react';
import { formatBytes } from '@/lib/utils';

interface MetricsSummaryProps {
  stats: UserStats;
}

export function MetricsSummary({ stats }: MetricsSummaryProps) {
  const cards = [
    {
      label: 'TOTAL INVESTIGATIONS',
      value: stats.totalInvestigations,
      sub: 'Lifetime audited assets',
      icon: Sparkles,
      color: 'text-accent',
      borderColor: 'border-accent/40',
      bgGlow: 'bg-accent/5',
    },
    {
      label: 'AI-GENERATED DETECTIONS',
      value: stats.aiGeneratedCount,
      sub: `${stats.totalInvestigations > 0 ? Math.round((stats.aiGeneratedCount / stats.totalInvestigations) * 100) : 0}% of all uploads`,
      icon: Sparkles,
      color: 'text-accent-highlight',
      borderColor: 'border-purple-500/30',
      bgGlow: 'bg-purple-500/5',
    },
    {
      label: 'LIKELY AUTHENTIC PHOTOS',
      value: stats.authenticCount,
      sub: `${stats.totalInvestigations > 0 ? Math.round((stats.authenticCount / stats.totalInvestigations) * 100) : 0}% verified camera sensors`,
      icon: ShieldCheck,
      color: 'text-status-success',
      borderColor: 'border-status-success/30',
      bgGlow: 'bg-status-success/5',
    },
    {
      label: 'MANIPULATED / INCONCLUSIVE',
      value: stats.manipulatedCount + stats.inconclusiveCount,
      sub: `${stats.manipulatedCount} spliced, ${stats.inconclusiveCount} inconclusive`,
      icon: AlertTriangle,
      color: 'text-status-warning',
      borderColor: 'border-status-warning/30',
      bgGlow: 'bg-status-warning/5',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.label}
            className={`p-5 border ${card.borderColor} ${card.bgGlow} transition-all duration-200 hover:scale-[1.01]`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-foreground-secondary uppercase tracking-wider">
                {card.label}
              </span>
              <Icon className={`w-4 h-4 ${card.color}`} />
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground">
                {card.value}
              </span>
            </div>
            <span className="block mt-1 text-[11px] text-foreground-secondary font-mono">
              {card.sub}
            </span>
          </Card>
        );
      })}
    </div>
  );
}
