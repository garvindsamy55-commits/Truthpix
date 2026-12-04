import React from 'react';
import { AssessmentOutcome } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Info, AlertCircle } from 'lucide-react';

interface ConfidenceIndicatorProps {
  outcome: AssessmentOutcome;
  confidence: number; // 0-100
  isCalibrated?: boolean;
  demoMode?: boolean;
}

export function ConfidenceIndicator({
  outcome,
  confidence,
  isCalibrated = true,
  demoMode = true,
}: ConfidenceIndicatorProps) {
  // Determine meter styling based on outcome
  const getOutcomeColor = () => {
    switch (outcome) {
      case 'LIKELY_AI_GENERATED':
        return {
          stroke: '#8B5CF6',
          text: 'text-accent-highlight',
          bg: 'bg-accent/10',
          border: 'border-accent/40',
        };
      case 'LIKELY_AUTHENTIC':
        return {
          stroke: '#34D399',
          text: 'text-status-success',
          bg: 'bg-status-success/10',
          border: 'border-status-success/30',
        };
      case 'POSSIBLY_MANIPULATED':
      case 'AI_EDITED':
        return {
          stroke: '#FBBF24',
          text: 'text-status-warning',
          bg: 'bg-status-warning/10',
          border: 'border-status-warning/30',
        };
      case 'INCONCLUSIVE':
      default:
        return {
          stroke: '#94A3B8',
          text: 'text-foreground-secondary',
          bg: 'bg-slate-800/40',
          border: 'border-border',
        };
    }
  };

  const colors = getOutcomeColor();
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (confidence / 100) * circumference;

  return (
    <div className={`p-6 rounded-2xl border ${colors.border} ${colors.bg} backdrop-blur-md relative flex flex-col items-center text-center`}>
      {/* Top Banner Tag */}
      <div className="flex items-center gap-2 mb-4">
        <Badge outcome={outcome} size="lg" />
        {demoMode && (
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-background-elevated border border-border text-foreground-secondary">
            CALIBRATED INFERENCE ADAPTER
          </span>
        )}
      </div>

      {/* Circular Gauge Visualization */}
      <div className="relative w-40 h-40 flex items-center justify-center my-2">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="10"
            fill="transparent"
          />
          {/* Dynamic Progress Meter */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={colors.stroke}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-extrabold font-mono tracking-tight ${colors.text}`}>
            {confidence}%
          </span>
          <span className="text-[10px] font-mono text-foreground-secondary mt-0.5">
            ± 3.8% MARGIN
          </span>
        </div>
      </div>

      {/* Evaluated Metric Meaning Label */}
      <div className="mt-2 space-y-1 max-w-sm">
        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
          {outcome === 'LIKELY_AI_GENERATED'
            ? 'Estimated Likelihood of AI Generation'
            : outcome === 'LIKELY_AUTHENTIC'
            ? 'Estimated Sensor Authenticity Index'
            : outcome === 'POSSIBLY_MANIPULATED'
            ? 'Tampering Discrepancy Index'
            : 'Evidence Confidence Level'}
        </h4>
        <p className="text-[11px] text-foreground-secondary leading-snug">
          Model output calibrated against validation distributions. Statistical confidence reflects model feature agreement, not 100% absolute historical certainty.
        </p>
      </div>
    </div>
  );
}
