import React from 'react';
import { Card } from '@/components/ui/Card';
import { Sparkles, Cpu, FileSearch, Crosshair, HelpCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function FeatureSection() {
  const features = [
    {
      code: '01',
      title: 'AI Detection',
      tagline: 'Analyse visual patterns using machine learning.',
      description:
        'Evaluates deep latent distributions, diffusion noise artifacts, and neural patch signatures across modern generative models including Midjourney, Stable Diffusion, and DALL-E.',
      icon: Sparkles,
      gradient: 'from-purple-500/10 via-purple-500/5 to-transparent',
      accentColor: 'text-accent',
    },
    {
      code: '02',
      title: 'Image Forensics',
      tagline: 'Investigate compression, frequency, noise, and visual inconsistencies.',
      description:
        'Calculates 2D Discrete Fourier Transforms to spot upsampling checkerboard spikes, and extracts PRNU sensor footprints to verify physical camera sensor noise continuity.',
      icon: Cpu,
      gradient: 'from-blue-500/10 via-blue-500/5 to-transparent',
      accentColor: 'text-blue-400',
    },
    {
      code: '03',
      title: 'Provenance Intelligence',
      tagline: 'Inspect available Content Credentials and image metadata.',
      description:
        'Verifies cryptographic C2PA JUMBF manifests, camera hardware profiles (Canon, Sony, Leica, Nikon), capture timestamps, and software signature audit logs.',
      icon: FileSearch,
      gradient: 'from-emerald-500/10 via-emerald-500/5 to-transparent',
      accentColor: 'text-emerald-400',
    },
    {
      code: '04',
      title: 'Manipulation Detection',
      tagline: 'Identify potentially suspicious image regions.',
      description:
        'Applies Error Level Analysis (ELA) across JPEG 8x8 DCT quantization tables to pinpoint localized re-saving, clone-stamping, splicing, and generative in-painting.',
      icon: Crosshair,
      gradient: 'from-amber-500/10 via-amber-500/5 to-transparent',
      accentColor: 'text-amber-400',
    },
    {
      code: '05',
      title: 'Explainable AI',
      tagline: 'Present evidence and explain model predictions.',
      description:
        'Replaces opaque black-box verdicts with transparent evidence cards, Grad-CAM activation heatmaps, conflicting indicator notes, and calibrated uncertainty bounds.',
      icon: HelpCircle,
      gradient: 'from-violet-500/10 via-violet-500/5 to-transparent',
      accentColor: 'text-violet-400',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background-elevated border border-border text-xs font-mono text-accent-highlight">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            MULTI-LAYER FORENSIC ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Every pixel tells a story.
          </h2>
          <p className="text-base text-foreground-secondary leading-relaxed">
            Authenticity cannot be decided by a single heuristic. TRUTHPIX AI fuses deep neural detection, frequency-domain signal processing, and cryptographic provenance into a cohesive investigative framework.
          </p>
        </div>

        {/* 5 Distinct Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.slice(0, 3).map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="p-6 relative overflow-hidden group hover:border-accent/40 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-background-elevated border border-border group-hover:border-accent/40 flex items-center justify-center transition-colors">
                      <Icon className={`w-5 h-5 ${feature.accentColor}`} />
                    </div>
                    <span className="font-mono text-xs text-foreground-secondary/60">
                      {feature.code}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-white transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs font-medium text-accent-secondary mt-0.5">
                      {feature.tagline}
                    </p>
                  </div>
                  <p className="text-xs text-foreground-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom 2 Feature Cards (Wide Balanced Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {features.slice(3, 5).map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="p-6 relative overflow-hidden group hover:border-accent/40 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-background-elevated border border-border group-hover:border-accent/40 flex items-center justify-center transition-colors">
                      <Icon className={`w-5 h-5 ${feature.accentColor}`} />
                    </div>
                    <span className="font-mono text-xs text-foreground-secondary/60">
                      {feature.code}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-white transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs font-medium text-accent-secondary mt-0.5">
                      {feature.tagline}
                    </p>
                  </div>
                  <p className="text-xs text-foreground-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
