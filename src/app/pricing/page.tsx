import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check, Sparkles, Shield, ArrowRight, HelpCircle } from 'lucide-react';

export default function PricingPage() {
  const tiers = [
    {
      name: 'Community / Researcher',
      price: '$0',
      period: 'forever',
      description: 'For student journalists, independent researchers, and general internet verification.',
      features: [
        '50 image investigations / month',
        'ViT neural generative detection',
        'Standard EXIF container inspection',
        '2D Fourier FFT frequency spectrum',
        'Web interface & history archive',
        'Community discord support',
      ],
      cta: 'Start Free Analysis',
      ctaVariant: 'outline' as const,
      highlight: false,
    },
    {
      name: 'Forensic Professional',
      price: '$89',
      period: 'per seat / month',
      description: 'For fact-checkers, newsrooms, legal forensic experts, and cybersecurity teams.',
      features: [
        '2,500 image investigations / month',
        'All 5 Multi-Engine Forensic Pipelines',
        'PRNU camera sensor noise profiling',
        'Error Level Analysis (ELA) with split slider',
        'C2PA Content Credentials cryptographic audit',
        'Cryptographic PDF evidentiary dossiers',
        'Developer REST API (60 req/min)',
        'Priority queue execution',
      ],
      cta: 'Launch Pro Forensic',
      ctaVariant: 'primary' as const,
      highlight: true,
    },
    {
      name: 'Enterprise Intelligence',
      price: 'Custom',
      period: 'annual agreement',
      description: 'For global media corporations, intelligence agencies, and platform moderation teams.',
      features: [
        'Unlimited high-throughput processing',
        'Custom private on-premise / VPC deployment',
        'Zero-retention ephemeral memory mode',
        'Fine-tuned domain model adapters',
        'Dedicated 24/7 technical forensic lead',
        'Custom legal chain-of-custody compliance',
        'Sub-500ms dedicated GPU cluster SLA',
      ],
      cta: 'Contact Intelligence Sales',
      ctaVariant: 'secondary' as const,
      highlight: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-16">
      {/* Title & Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-xs font-mono text-accent-highlight">
          TRANSPARENT TIER ARCHITECTURE
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Calibrated Plans for Every Mission
        </h1>
        <p className="text-base text-foreground-secondary leading-relaxed">
          From ad-hoc investigative inquiries to high-throughput content moderation queues. Choose the level of forensic depth your team requires.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={`p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
              tier.highlight
                ? 'border-accent bg-background-elevated/90 glow-purple shadow-2xl shadow-accent/20 md:-translate-y-2'
                : 'border-border bg-background-card'
            }`}
          >
            {tier.highlight && (
              <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-lg bg-accent text-[10px] font-mono text-white font-bold tracking-wider uppercase">
                MOST POPULAR
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground">{tier.name}</h3>
                <p className="text-xs text-foreground-secondary mt-1">{tier.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold font-mono text-foreground">{tier.price}</span>
                <span className="text-xs text-foreground-secondary font-mono">/{tier.period}</span>
              </div>

              <div className="pt-4 border-t border-border/60 space-y-3">
                <span className="text-xs font-mono text-foreground font-semibold uppercase tracking-wider block">
                  Included Capabilities:
                </span>
                <ul className="space-y-2.5 text-xs text-foreground-secondary">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Link href="/analyze">
                <Button
                  variant={tier.ctaVariant}
                  size="md"
                  className="w-full text-xs font-mono"
                >
                  {tier.cta}
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* FAQ Strip */}
      <div className="max-w-3xl mx-auto pt-12 border-t border-border space-y-6">
        <h3 className="text-xl font-bold text-foreground text-center">
          Forensic Integrity FAQ
        </h3>
        <div className="space-y-4 text-xs text-foreground-secondary">
          <div className="p-4 rounded-xl bg-background-card border border-border space-y-1.5">
            <h4 className="font-semibold text-foreground">Can TRUTHPIX AI prove an image is 100% genuine in court?</h4>
            <p>
              No automated AI detection system can mathematically establish 100% certainty. TRUTHPIX AI reports probabilistic model inferences, spatial anomalies, and verifiable cryptographic provenance (C2PA). Our dossiers provide evidentiary indicators to support human expert testimony.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-background-card border border-border space-y-1.5">
            <h4 className="font-semibold text-foreground">Are my uploaded images used to train future AI models?</h4>
            <p>
              Never. We enforce strict data confidentiality. Uploaded assets are processed ephemerally in RAM and purged according to your account retention settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
