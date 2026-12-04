import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ShieldCheck, Lock, Trash2, EyeOff, Server, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function PrivacySection() {
  const points = [
    {
      title: 'Secure Image Handling',
      description: 'Images are processed in ephemeral memory. No unencrypted storage or exposure to public model training sets.',
      icon: Lock,
    },
    {
      title: 'Clear Retention Policies',
      description: 'Uploaded analysis assets are set to auto-purge after your selected session duration (1 hour to 30 days).',
      icon: ShieldCheck,
    },
    {
      title: 'User-Controlled Deletion',
      description: 'One-click immediate purge of any investigation, forensic artifact, or report link from our servers.',
      icon: Trash2,
    },
    {
      title: 'Zero Public Exposure',
      description: 'Your investigation files remain completely private and access-controlled. Never shared or searchable by third parties.',
      icon: EyeOff,
    },
    {
      title: 'Transparent Processing',
      description: 'Every forensic engine reports its assumptions, limitations, and confidence boundaries without hidden black boxes.',
      icon: Server,
    },
  ];

  return (
    <section className="py-24 border-t border-border bg-background-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background-elevated border border-border text-xs font-mono text-status-success">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
              PRIVACY & CONFIDENTIALITY FIRST
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Your images. Your control.
            </h2>
            <p className="text-sm text-foreground-secondary leading-relaxed">
              Forensic inquiries frequently involve sensitive newsroom leaks, unreleased creative material, or private evidentiary documents. TRUTHPIX AI adheres to strict data minimization principles.
            </p>
            <div className="pt-2">
              <Link href="/settings">
                <Button variant="outline" size="sm" className="gap-2">
                  Configure Retention Settings
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Cards Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {points.map((pt) => {
              const Icon = pt.icon;
              return (
                <div
                  key={pt.title}
                  className="p-5 rounded-xl border border-border bg-background-card hover:border-accent/40 transition-colors space-y-2.5"
                >
                  <div className="w-8 h-8 rounded-lg bg-background-elevated border border-border flex items-center justify-center">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{pt.title}</h3>
                  <p className="text-xs text-foreground-secondary leading-relaxed">
                    {pt.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-background-card via-background-elevated to-background-card border border-accent/30 shadow-2xl shadow-accent/10 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-forensic-grid opacity-20 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Ready to question what you see?
            </h3>
            <p className="text-sm text-foreground-secondary">
              Upload an image to inspect its spatial noise, frequency spectrum, camera metadata, and generative model signatures.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link href="/analyze">
                <Button variant="primary" size="lg" className="gap-2">
                  Start Your Investigation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="lg">
                  View Intelligence Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
