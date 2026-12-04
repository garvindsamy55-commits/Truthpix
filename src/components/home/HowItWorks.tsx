import React from 'react';
import { Upload, Cpu, Layers, FileCheck } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Upload Image',
      description: 'Ingest JPG, PNG, WEBP, or TIFF assets. Cryptographic SHA-256 hash generated immediately for chain-of-custody verification.',
      icon: Upload,
    },
    {
      step: '02',
      title: 'Multi-Engine Analysis',
      description: 'Parallel execution across 5 specialized forensic pipelines: ViT spatial anomaly, 2D FFT, PRNU sensor noise, EXIF, and C2PA manifests.',
      icon: Cpu,
    },
    {
      step: '03',
      title: 'Evidence Aggregation',
      description: 'Bayesian evidence fusion cross-correlates model predictions against hard physical indicators to isolate conflicting or supporting data.',
      icon: Layers,
    },
    {
      step: '04',
      title: 'Forensic Report',
      description: 'Explore interactive heatmaps, inspect bounding-box anomalies, review confidence intervals, and export cryptographic PDF dossiers.',
      icon: FileCheck,
    },
  ];

  return (
    <section className="py-24 border-t border-border bg-background-secondary/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background-elevated border border-border text-xs font-mono text-accent-highlight">
            RIGOROUS WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            How an Investigation Works
          </h2>
          <p className="text-sm text-foreground-secondary leading-relaxed">
            From binary ingestion to explainable intelligence in seconds. A transparent, four-phase evidentiary workflow designed for analysts and journalists.
          </p>
        </div>

        {/* 4-Step Horizontal Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative p-6 rounded-xl border border-border bg-background-card flex flex-col justify-between group hover:border-accent/40 transition-colors"
              >
                {/* Connecting subtle line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 h-[1px] bg-border z-10" />
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-accent">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-background-elevated border border-border flex items-center justify-center">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs text-foreground-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 text-[10px] font-mono text-foreground-secondary/70">
                  PHASE // {item.step}_EXECUTION
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
