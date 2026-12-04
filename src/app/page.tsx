import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { HeroScanner } from '@/components/home/HeroScanner';
import { TrustStrip } from '@/components/home/TrustStrip';
import { FeatureSection } from '@/components/home/FeatureSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { TechArchitecture } from '@/components/home/TechArchitecture';
import { PrivacySection } from '@/components/home/PrivacySection';
import { Sparkles, ArrowRight, Shield, Terminal, Activity } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden forensic-grid-bg">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/15 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Headline & Action Column */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Small System Status & Identity Label */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-elevated/80 border border-border text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-foreground-secondary uppercase tracking-wider font-semibold">
                  DIGITAL IMAGE INTELLIGENCE PLATFORM
                </span>
                <span className="text-border">|</span>
                <span className="text-status-success font-mono text-[11px]">READY</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
                Not Everything You See <br />
                <span className="bg-gradient-to-r from-accent via-accent-secondary to-highlight bg-clip-text text-transparent">
                  Is What It Seems.
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed max-w-xl">
                Investigate digital images with advanced AI detection, forensic intelligence, and provenance verification. Understand the evidentiary difference between model predictions, spatial anomalies, and certified cryptographic origins.
              </p>

              {/* Call to Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link href="/analyze">
                  <Button variant="primary" size="lg" className="gap-2.5 text-base">
                    <Sparkles className="w-4 h-4" />
                    Analyze an Image
                  </Button>
                </Link>
                <Link href="#technology">
                  <Button variant="secondary" size="lg" className="gap-2">
                    Explore the Technology
                    <ArrowRight className="w-4 h-4 text-foreground-secondary" />
                  </Button>
                </Link>
              </div>

              {/* Quick Trust Checklist */}
              <div className="pt-4 flex items-center gap-6 text-xs text-foreground-secondary font-mono">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-accent" />
                  <span>No Model Training on Uploads</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-accent" />
                  <span>Calibrated Uncertainty</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Forensic Inspection Instrument */}
            <div className="lg:col-span-6 w-full">
              <HeroScanner />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <TrustStrip />

      {/* FEATURE SECTION (5 Cards) */}
      <FeatureSection />

      {/* HOW IT WORKS (4-Step Horizontal Process) */}
      <HowItWorks />

      {/* TECHNOLOGY ARCHITECTURE (Interactive Flow) */}
      <TechArchitecture />

      {/* PRIVACY & SECURITY SECTION */}
      <PrivacySection />
    </div>
  );
}
