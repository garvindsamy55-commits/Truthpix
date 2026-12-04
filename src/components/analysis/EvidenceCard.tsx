import React, { useState } from 'react';
import { ModuleEvidence } from '@/lib/types';
import { ChevronDown, ChevronUp, CheckCircle, AlertTriangle, AlertCircle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EvidenceCardProps {
  evidence: ModuleEvidence;
}

export function EvidenceCard({ evidence }: EvidenceCardProps) {
  const [expanded, setExpanded] = useState(false);

  const getStatusIcon = () => {
    switch (evidence.status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-status-success" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-status-warning" />;
      case 'not_analyzed':
        return <HelpCircle className="w-4 h-4 text-slate-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-status-danger" />;
    }
  };

  return (
    <div className="rounded-xl border border-border bg-background-card hover:border-border/80 transition-all overflow-hidden">
      {/* Header Bar */}
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-background-elevated border border-border flex items-center justify-center font-mono text-xs font-bold text-accent">
            {evidence.code}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-foreground">{evidence.name}</h4>
              <span className="flex items-center gap-1 text-[11px] font-mono text-foreground-secondary">
                {getStatusIcon()}
                <span className="capitalize">{evidence.status.replace('_', ' ')}</span>
              </span>
            </div>
            <p className="text-xs font-mono text-accent-secondary mt-0.5">
              {evidence.verdict}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {evidence.confidence > 0 && (
            <div className="text-right hidden sm:block">
              <span className="text-xs font-mono font-bold text-foreground">
                {evidence.confidence}%
              </span>
              <span className="block text-[10px] font-mono text-foreground-secondary">
                Confidence
              </span>
            </div>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated transition-colors"
            aria-label="Expand module evidence"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Summary Line */}
      <div className="px-4 pb-3 text-xs text-foreground-secondary leading-relaxed border-b border-border/40">
        {evidence.summary}
      </div>

      {/* Key Metrics Chips */}
      <div className="px-4 py-2.5 bg-background-elevated/40 flex flex-wrap gap-2 text-[11px] font-mono">
        {Object.entries(evidence.metrics).map(([key, value]) => (
          <span
            key={key}
            className="px-2 py-0.5 rounded bg-background border border-border text-foreground-secondary"
          >
            <span className="text-foreground-secondary/70">{key}:</span>{' '}
            <span className="text-foreground font-medium">{String(value)}</span>
          </span>
        ))}
      </div>

      {/* Expandable Technical Details & Limitations */}
      {expanded && (
        <div className="p-4 bg-background-secondary/60 border-t border-border space-y-3 text-xs">
          <div>
            <span className="font-mono text-[11px] text-accent uppercase font-semibold block mb-1.5">
              Technical Observation Points:
            </span>
            <ul className="space-y-1 text-foreground-secondary pl-3">
              {evidence.details.map((detail, idx) => (
                <li key={idx} className="list-disc list-outside">
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {evidence.limitations && (
            <div className="p-2.5 rounded bg-background-card border border-border/80 text-[11px] text-foreground-secondary leading-normal">
              <span className="font-mono text-status-warning font-semibold mr-1">
                Forensic Limitation:
              </span>
              {evidence.limitations}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
