'use client';

import React from 'react';
import { SAMPLE_PRESETS, SampleInvestigationPreset } from '@/lib/forensics/sampleData';
import { Sparkles, ShieldCheck, AlertTriangle } from 'lucide-react';

interface SampleImagesSelectorProps {
  onSelectPreset: (preset: SampleInvestigationPreset) => void;
}

export function SampleImagesSelector({ onSelectPreset }: SampleImagesSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase text-foreground-secondary tracking-wider">
          Or Test Instant Pre-Calibrated Samples:
        </span>
        <span className="text-[11px] font-mono text-accent">
          No upload required
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SAMPLE_PRESETS.map((preset) => {
          const isAi = preset.category.includes('AI');
          const isAuthentic = preset.category.includes('Authentic');

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="p-3 rounded-xl border border-border bg-background-elevated/60 hover:bg-background-elevated hover:border-accent/40 text-left transition-all group flex items-start gap-3"
            >
              <img
                src={preset.thumbnailUrl}
                alt={preset.name}
                className="w-14 h-14 rounded-lg object-cover border border-border shrink-0 group-hover:border-accent/40 transition-colors"
              />
              <div className="space-y-1 overflow-hidden">
                <div className="flex items-center gap-1.5">
                  {isAi ? (
                    <Sparkles className="w-3 h-3 text-accent shrink-0" />
                  ) : isAuthentic ? (
                    <ShieldCheck className="w-3 h-3 text-status-success shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3 h-3 text-status-warning shrink-0" />
                  )}
                  <span className="text-[10px] font-mono font-semibold uppercase text-accent-highlight truncate">
                    {preset.category}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-foreground truncate group-hover:text-white">
                  {preset.name}
                </h4>
                <p className="text-[10px] text-foreground-secondary line-clamp-1">
                  {preset.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
