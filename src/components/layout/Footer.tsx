import React from 'react';
import Link from 'next/link';
import { Shield, Activity, Lock, Cpu, Globe, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary text-foreground-secondary text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-background-elevated border border-accent/40 flex items-center justify-center">
                <Shield className="w-4 h-4 text-accent" />
              </div>
              <span className="font-bold tracking-tight text-foreground text-base">
                TRUTHPIX <span className="text-accent text-xs font-mono">AI</span>
              </span>
            </Link>
            <p className="text-xs text-foreground-secondary leading-relaxed max-w-sm">
              Advanced digital image forensics and AI authenticity intelligence.
              Investigating pixel anomalies, frequency-domain artifacts, metadata provenance, and generative model signatures.
            </p>
            {/* Live System Status Pill */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-background-card border border-border text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status-success"></span>
              </span>
              <span className="font-mono text-[11px] text-foreground tracking-wide">
                FORENSIC ENGINE READY
              </span>
              <span className="text-border">|</span>
              <span className="font-mono text-[10px] text-foreground-secondary">
                v2.4-CALIBRATED
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/analyze" className="hover:text-foreground transition-colors">
                  Analysis Workspace
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Intelligence Dashboard
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-foreground transition-colors">
                  Investigation History
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground transition-colors">
                  Enterprise Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology & Developers */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">Technology</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/api" className="hover:text-foreground transition-colors flex items-center gap-1">
                  Developer API <ArrowUpRight className="w-3 h-3 text-foreground-secondary" />
                </Link>
              </li>
              <li>
                <Link href="/#technology" className="hover:text-foreground transition-colors">
                  Multi-Engine Architecture
                </Link>
              </li>
              <li>
                <Link href="/about#c2pa" className="hover:text-foreground transition-colors">
                  Content Credentials (C2PA)
                </Link>
              </li>
              <li>
                <Link href="/about#limitations" className="hover:text-foreground transition-colors">
                  Uncertainty & Limitations
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">Governance</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About TRUTHPIX AI
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-foreground transition-colors">
                  Privacy & Data Retention
                </Link>
              </li>
              <li>
                <span className="text-foreground-secondary/70 cursor-not-allowed">
                  Chain-of-Custody Standard
                </span>
              </li>
              <li>
                <span className="text-foreground-secondary/70 cursor-not-allowed">
                  Terms of Forensic Inquiry
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground-secondary">
          <p className="max-w-2xl text-[11px] text-foreground-secondary/80">
            Forensic Notice: TRUTHPIX AI provides probabilistic evidentiary analysis and forensic indicators.
            No automated system can establish absolute binary authenticity with 100% certainty. All assessments must be considered in conjunction with verified provenance and context.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>© {new Date().getFullYear()} TRUTHPIX AI Technologies Inc.</span>
            <span>All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
