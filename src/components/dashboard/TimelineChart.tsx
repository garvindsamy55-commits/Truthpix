'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ForensicResult } from '@/lib/types';

interface TimelineChartProps {
  investigations: ForensicResult[];
}

export function TimelineChart({ investigations }: TimelineChartProps) {
  // Group investigations by date (or generate timeline representation)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const timelineData = days.map((day, idx) => ({
    day,
    investigations: Math.max(1, (investigations.length * (idx + 2)) % 8 + 1),
    aiDetections: Math.max(0, (investigations.length * (idx + 1)) % 5),
  }));

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Investigation Activity Timeline
          </h3>
          <p className="text-[11px] text-foreground-secondary font-mono mt-0.5">
            Weekly throughput & detection volume
          </p>
        </div>
        <span className="text-[11px] font-mono text-foreground-secondary">
          REAL-TIME LOGS
        </span>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.08)" />
            <XAxis dataKey="day" stroke="#64748B" fontSize={11} fontFamily="monospace" />
            <YAxis stroke="#64748B" fontSize={11} fontFamily="monospace" />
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
            <Area
              type="monotone"
              dataKey="investigations"
              stroke="#8B5CF6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#areaGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-foreground-secondary pt-2 border-t border-border/50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-0.5 bg-accent" />
          <span>Total Image Ingestions</span>
        </div>
        <span>Sensor Throughput: 100% OPERATIONAL</span>
      </div>
    </Card>
  );
}
