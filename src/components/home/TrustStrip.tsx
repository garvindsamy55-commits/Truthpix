import React from 'react';
import { Cpu, ShieldCheck, FileKey, Sparkles } from 'lucide-react';

export function TrustStrip() {
  const pillars = [
    {
      title: 'AI IMAGE DETECTION',
      subtitle: 'Spatial feature extraction & latent anomaly inference',
      icon: Sparkles,
    },
    {
      title: 'DIGITAL FORENSICS',
      subtitle: 'Error Level Analysis (ELA) & PRNU sensor noise verification',
      icon: Cpu,
    },
    {
      title: 'CONTENT PROVENANCE',
      subtitle: 'Cryptographic C2PA & Content Authenticity Initiative audits',
      icon: FileKey,
    },
    {
      title: 'EXPLAINABLE ANALYSIS',
      subtitle: 'Calibrated confidence intervals & transparent evidence synthesis',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="border-y border-border bg-background-secondary/50 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3.5 group">
                <div className="w-8 h-8 rounded-lg bg-background-elevated border border-border group-hover:border-accent/40 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4 text-accent group-hover:text-accent-secondary transition-colors" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-foreground-secondary leading-snug">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
