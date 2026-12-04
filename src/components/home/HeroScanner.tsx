'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Activity, Layers, Eye, Scan, Cpu, Crosshair } from 'lucide-react';

export function HeroScanner() {
  const [activeLayer, setActiveLayer] = useState<'scan' | 'fft' | 'noise'>('scan');

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-2xl border border-border bg-background-card/90 backdrop-blur-xl shadow-2xl shadow-accent/15 overflow-hidden group">
      {/* Top Header of the Forensic Instrument */}
      <div className="px-4 py-3 border-b border-border bg-background-elevated/70 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <span className="font-mono text-xs text-foreground-secondary ml-2 flex items-center gap-1.5">
            <Crosshair className="w-3.5 h-3.5 text-accent" />
            SPECTRAL_INSPECTOR // BUFFER_01
          </span>
        </div>

        {/* Layer Mode Switcher */}
        <div className="flex items-center bg-background rounded-lg p-0.5 border border-border">
          <button
            onClick={() => setActiveLayer('scan')}
            className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors ${
              activeLayer === 'scan' ? 'bg-accent text-white' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            SCAN
          </button>
          <button
            onClick={() => setActiveLayer('fft')}
            className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors ${
              activeLayer === 'fft' ? 'bg-accent text-white' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            FFT
          </button>
          <button
            onClick={() => setActiveLayer('noise')}
            className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors ${
              activeLayer === 'noise' ? 'bg-accent text-white' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            NOISE
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
        {/* Background Image Representation */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-500"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80')`,
            filter:
              activeLayer === 'noise'
                ? 'grayscale(100%) contrast(180%) invert(20%)'
                : activeLayer === 'fft'
                ? 'hue-rotate(270deg) contrast(150%)'
                : 'none',
          }}
        />

        {/* Forensic Pixel Grid Overlay */}
        <div className="absolute inset-0 bg-forensic-grid opacity-40 pointer-events-none" />

        {/* Dynamic Scanning Line */}
        <motion.div
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_12px_#8B5CF6] z-20 pointer-events-none"
          animate={{
            top: ['0%', '100%', '0%'],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="absolute right-4 -top-3 px-1.5 py-0.2 bg-accent text-[9px] font-mono text-white rounded">
            SCAN_DELTA: 0.89
          </div>
        </motion.div>

        {/* Targeted Detection Boxes with Technical Callouts */}
        <div className="absolute top-[28%] left-[30%] w-[38%] h-[40%] border border-accent/70 rounded bg-accent/10 pointer-events-none z-10">
          <div className="absolute -top-6 -left-1 px-1.5 py-0.5 rounded bg-background-elevated/90 border border-accent/50 text-[10px] font-mono text-accent-highlight flex items-center gap-1 shadow-lg">
            <Sparkles className="w-2.5 h-2.5" />
            SYNTHETIC_SMOOTHING [89%]
          </div>
          <div className="w-1.5 h-1.5 bg-accent absolute -top-1 -left-1" />
          <div className="w-1.5 h-1.5 bg-accent absolute -top-1 -right-1" />
          <div className="w-1.5 h-1.5 bg-accent absolute -bottom-1 -left-1" />
          <div className="w-1.5 h-1.5 bg-accent absolute -bottom-1 -right-1" />
        </div>

        {/* Secondary Boundary Box */}
        <div className="absolute bottom-[15%] right-[12%] w-[24%] h-[25%] border border-yellow-500/60 rounded bg-yellow-500/10 pointer-events-none z-10">
          <div className="absolute -bottom-5 right-0 px-1.5 py-0.2 rounded bg-background-elevated/90 border border-yellow-500/40 text-[9px] font-mono text-yellow-400">
            PRNU_INCONSISTENCY
          </div>
        </div>

        {/* Floating Forensic Metadata HUD Panels */}
        <div className="absolute top-4 left-4 z-20 space-y-1.5 pointer-events-none">
          <div className="px-2.5 py-1 rounded bg-background/85 backdrop-blur-md border border-border text-[11px] font-mono text-foreground flex items-center gap-2 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span>MODEL CONFIDENCE:</span>
            <span className="text-accent-highlight font-bold">89.4%</span>
          </div>

          <div className="px-2.5 py-1 rounded bg-background/85 backdrop-blur-md border border-border text-[11px] font-mono text-foreground-secondary flex items-center gap-2 shadow-lg">
            <Cpu className="w-3 h-3 text-foreground-secondary" />
            <span>2D FFT:</span>
            <span className="text-yellow-400">Periodic Grid Peaks Detected</span>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-2.5 py-1 rounded bg-background/85 backdrop-blur-md border border-border text-[11px] font-mono text-foreground-secondary flex items-center gap-2 shadow-lg">
            <span>CONTAINER:</span>
            <span className="text-red-400 font-semibold">NO C2PA MANIFEST</span>
          </div>
          <div className="px-2 py-0.5 rounded bg-background/80 border border-border text-[10px] font-mono text-foreground-secondary">
            RES: 1456 × 2048
          </div>
        </div>
      </div>

      {/* Bottom Technical Status Bar */}
      <div className="px-4 py-2.5 border-t border-border bg-background-card flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 text-foreground-secondary">
          <Activity className="w-3.5 h-3.5 text-accent" />
          <span>FUSION ENGINE: ACTIVE</span>
        </div>
        <div className="text-[11px] text-accent-highlight">
          ASSESSMENT: LIKELY AI-GENERATED
        </div>
      </div>
    </div>
  );
}
