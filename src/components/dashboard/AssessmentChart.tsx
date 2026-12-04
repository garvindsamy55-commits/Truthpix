'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { UserStats } from '@/lib/types';

interface AssessmentChartProps {
  stats: UserStats;
}

export function AssessmentChart({ stats }: AssessmentChartProps) {
  const data = [
    { name: 'Likely AI-Generated', value: stats.aiGeneratedCount, color: '#8B5CF6' },
    { name: 'Likely Authentic', value: stats.authenticCount, color: '#34D399' },
    { name: 'Manipulated / Spliced', value: stats.manipulatedCount, color: '#FBBF24' },
    { name: 'Inconclusive', value: stats.inconclusiveCount, color: '#64748B' },
  ].filter((item) => item.value > 0);

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Assessment Distribution
          </h3>
          <p className="text-[11px] text-foreground-secondary font-mono mt-0.5">
            Calibrated verdict breakdown
          </p>
        </div>
        <span className="text-xs font-mono text-accent">
          {stats.totalInvestigations} Total
        </span>
      </div>

      <div className="h-60 w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(8, 9, 13, 0.8)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121622',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F8FAFC',
                  fontFamily: 'monospace',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-foreground-secondary font-mono">
            No investigation data available
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-border/50">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-foreground-secondary truncate">{entry.name}:</span>
            <span className="text-foreground font-semibold">{entry.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
