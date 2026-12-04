'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { ArrowRight, Image as ImageIcon, Sliders, Cpu, GitMerge, FileCheck2, Info } from 'lucide-react';

export function TechArchitecture() {
  const [selectedNode, setSelectedNode] = useState<number>(2);

  const nodes = [
    {
      id: 0,
      title: 'Image Input',
      type: 'Raw Ingestion',
      icon: ImageIcon,
      summary: 'Upload & Validation',
      details: 'Ingests binary image streams, computes SHA-256 integrity digest, strips volatile transport wrappers, and checks dimensions/MIME types.',
      specs: ['MIME Sniffing', 'SHA-256 Hashing', 'ExifTool Byte Scraper'],
    },
    {
      id: 1,
      title: 'Preprocessing',
      type: 'Signal Conditioning',
      icon: Sliders,
      summary: 'Grayscale & FFT Decomposition',
      details: 'Computes Laplacian spatial derivatives, extracts high-pass residuals, generates 2D discrete Fourier representations, and separates color channels.',
      specs: ['Laplacian High-Pass Filter', '2D FFT Generator', 'DCT 8x8 Quantization Map'],
    },
    {
      id: 2,
      title: 'Detection Engines',
      type: 'Parallel Multi-Pipeline',
      icon: Cpu,
      summary: '5 Independent Evaluators',
      details: 'Executes ViT anomaly heuristics, frequency peak detection, PRNU sensor noise variance, EXIF structural inspection, and C2PA cryptographic signature audits.',
      specs: ['ViT Patch Attention', 'PRNU Sensor Profiler', 'C2PA Manifest Parser', 'Error Level Analysis (ELA)'],
    },
    {
      id: 3,
      title: 'Evidence Fusion',
      type: 'Bayesian Aggregator',
      icon: GitMerge,
      summary: 'Calibrated Confidence',
      details: 'Correlates model latent confidence against verifiable physical sensors. Reconciles conflicting findings and calculates calibrated uncertainty intervals.',
      specs: ['Calibrated Logistic Fusion', 'Conflict Matrix Reconciliation', 'Uncertainty Interval Engine'],
    },
    {
      id: 4,
      title: 'Final Assessment',
      type: 'Explainable Dossier',
      icon: FileCheck2,
      summary: 'Forensic Intelligence',
      details: 'Produces transparent verdict (Likely Authentic, Likely AI-Generated, Possibly Manipulated, AI-Edited, Inconclusive) with actionable supporting and conflicting evidence.',
      specs: ['Grad-CAM Heatmap', 'PDF Report Generation', 'Suggested Investigative Steps'],
    },
  ];

  return (
    <section id="technology" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background-elevated border border-border text-xs font-mono text-accent-highlight">
            SYSTEM ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Modular Intelligence Pipeline
          </h2>
          <p className="text-sm text-foreground-secondary leading-relaxed">
            Click through the pipeline stages below to inspect how raw image pixels are ingested, analyzed across independent forensic dimensions, and synthesized into explainable findings.
          </p>
        </div>

        {/* Interactive Architecture Flow Diagram */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-2 rounded-2xl bg-background-elevated/40 border border-border">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;
            return (
              <button
                key={node.title}
                onClick={() => setSelectedNode(node.id)}
                className={`p-4 rounded-xl text-left transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-background-card border border-accent/60 shadow-lg shadow-accent/20'
                    : 'bg-background-card/50 border border-border/50 hover:border-border hover:bg-background-card/80'
                }`}
              >
                {/* Arrow connector */}
                {index < nodes.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-border z-10" />
                )}

                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-background-elevated border border-border flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-accent' : 'text-foreground-secondary'}`} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider block">
                      Stage {node.id + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-foreground mt-0.5">
                      {node.title}
                    </h4>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-border/40 text-[10px] font-mono text-foreground-secondary truncate">
                  {node.summary}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Node Detail Inspector Card */}
        <Card className="mt-8 p-6 lg:p-8 bg-background-card/90 border border-border" glow>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-accent/20 border border-accent/40 font-mono text-xs text-accent-highlight">
                  STAGE 0{nodes[selectedNode].id + 1} INSPECTOR
                </span>
                <span className="text-xs font-mono text-foreground-secondary">
                  // {nodes[selectedNode].type}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {nodes[selectedNode].title}
              </h3>
              <p className="text-sm text-foreground-secondary leading-relaxed">
                {nodes[selectedNode].details}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-background-elevated border border-border space-y-2">
              <span className="text-xs font-mono text-foreground font-semibold flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-accent" />
                TECHNICAL SPECIFICATIONS
              </span>
              <ul className="space-y-1.5 pt-1">
                {nodes[selectedNode].specs.map((spec) => (
                  <li key={spec} className="text-xs font-mono text-foreground-secondary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
