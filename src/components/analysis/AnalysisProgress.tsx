'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface AnalysisProgressProps {
  currentStepIndex: number;
  stepMessage: string;
  percent: number;
}

export function AnalysisProgress({
  currentStepIndex,
  stepMessage,
  percent,
}: AnalysisProgressProps) {
  const pipelineSteps = [
    'Image Ingestion & Cryptographic Hashing',
    'Metadata & Container Marker Parsing',
    'Content Provenance Verification (C2PA)',
    'Visual Feature & Texture Extraction',
    'Frequency-Domain 2D Fourier Analysis',
    'Manipulation & Splicing Investigation',
    'Evidence Synthesis & Calibrated Assessment',
  ];

  return (
    <div className="p-8 rounded-2xl border border-accent/40 bg-background-card/90 backdrop-blur-xl shadow-2xl shadow-accent/15 max-w-2xl mx-auto space-y-6">
      {/* Header & Status */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
            <h3 className="font-mono text-sm font-semibold tracking-wider uppercase text-foreground">
              Executing Forensic Pipeline
            </h3>
          </div>
          <p className="text-xs text-foreground-secondary font-mono">
            MULTI-ENGINE REASONING // PARALLEL INFERENCE
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold font-mono text-accent-highlight">
            {percent}%
          </span>
          <span className="block text-[10px] font-mono text-foreground-secondary">
            PROGRESS
          </span>
        </div>
      </div>

      {/* Animated Glowing Progress Bar */}
      <div className="relative w-full h-2 rounded-full bg-background-elevated overflow-hidden border border-border">
        <motion.div
          className="h-full bg-gradient-to-r from-accent via-accent-secondary to-highlight shadow-[0_0_12px_#8B5CF6]"
          initial={{ width: '0%' }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Current Step Callout */}
      <div className="p-3 rounded-lg bg-background-elevated border border-border flex items-center gap-3">
        <Loader2 className="w-4 h-4 text-accent animate-spin shrink-0" />
        <span className="text-xs font-mono text-foreground truncate">
          {stepMessage}
        </span>
      </div>

      {/* 7-Step Check Sequence List */}
      <div className="space-y-2 pt-2 border-t border-border/50">
        {pipelineSteps.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;

          return (
            <div
              key={step}
              className={`flex items-center justify-between text-xs font-mono py-1 px-2 rounded transition-colors ${
                isCurrent
                  ? 'bg-accent/10 text-accent-highlight border border-accent/30'
                  : isDone
                  ? 'text-foreground-secondary'
                  : 'text-foreground-secondary/40'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-status-success" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 text-accent animate-spin" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-border inline-block" />
                )}
                <span>
                  0{idx + 1}. {step}
                </span>
              </div>
              <span className="text-[10px] uppercase">
                {isDone ? 'COMPLETE' : isCurrent ? 'RUNNING' : 'PENDING'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
