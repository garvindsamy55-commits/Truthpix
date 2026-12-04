import React from 'react';
import { Card } from '@/components/ui/Card';
import { Shield, Sparkles, Cpu, Award, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-16">
      {/* Hero Mission */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-xs font-mono text-accent-highlight">
          MISSION & SCIENTIFIC ETHOS
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          See Beyond the Pixels.
        </h1>
        <p className="text-base text-foreground-secondary leading-relaxed">
          TRUTHPIX AI was founded to restore verifiable transparency to visual journalism and digital media. We believe digital forensics must bridge advanced machine learning with the physical principles of optical sensors and cryptography.
        </p>
      </div>

      {/* Core Principle: Why 100% Certainty is a Myth */}
      <Card className="p-8 border-status-warning/30 bg-background-card/90 space-y-4" glow>
        <div className="flex items-center gap-2 text-status-warning font-mono text-xs font-bold uppercase tracking-wider">
          <AlertCircle className="w-4 h-4" />
          The Science of Forensic Uncertainty
        </div>
        <h2 className="text-xl font-bold text-foreground">
          Why True Authenticity Cannot Be Decided with 100% Binary Certainty
        </h2>
        <div className="space-y-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed">
          <p>
            Commercial AI detection platforms often mislead users with simplistic &ldquo;100% Real&rdquo; or &ldquo;100% Fake&rdquo; badges. In reality, image forensics operates under fundamental physical and mathematical constraints:
          </p>
          <ul className="space-y-2 pl-4 list-disc">
            <li>
              <strong>Aggressive Transcoding:</strong> Messaging apps and social networks strip high-frequency sensor noise (PRNU) and re-quantize JPEG DCT blocks, producing artifacts that can resemble diffusion smoothing.
            </li>
            <li>
              <strong>Latent Model Evolution:</strong> Generative models (Midjourney v6, SDXL, Flux, DALL-E 3) rapidly evolve. Training on known distributions does not guarantee generalization against unreleased architectures.
            </li>
            <li>
              <strong>Optical Staging:</strong> Even a cryptographically authenticated camera can photograph a physical high-resolution monitor or a staged deepfake print.
            </li>
          </ul>
          <p className="pt-2 text-foreground font-medium">
            For this reason, TRUTHPIX AI never claims binary perfection. We provide transparent confidence intervals, explainable heatmaps, and clear demarcations between model estimations, physical sensor signals, and cryptographic manifests.
          </p>
        </div>
      </Card>

      {/* The 5 Forensic Pillars Explained */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-foreground">
          Our Multi-Engine Scientific Foundation
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-2">
            <span className="text-[10px] font-mono text-accent uppercase font-bold">Pillar 01</span>
            <h4 className="text-base font-semibold text-foreground">Vision Transformer & CNN Latent Heuristics</h4>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Analyzes spatial patch correlations and diffusion noise residuals to detect high-density generative signatures.
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <span className="text-[10px] font-mono text-blue-400 uppercase font-bold">Pillar 02</span>
            <h4 className="text-base font-semibold text-foreground">2D Fast Fourier Transform (FFT)</h4>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Examines frequency power spectrum distributions. Natural photographs follow 1/f^alpha power decay, while neural upscalers create periodic grid spikes.
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Pillar 03</span>
            <h4 className="text-base font-semibold text-foreground">Photo-Response Non-Uniformity (PRNU)</h4>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Extracts high-pass noise residuals to identify microscopic silicon manufacturing imperfections unique to physical camera sensors.
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">Pillar 04</span>
            <h4 className="text-base font-semibold text-foreground">Error Level Analysis (ELA)</h4>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Measures localized differences in JPEG 8x8 DCT compression error levels to expose copy-move splicing and generative in-painting.
            </p>
          </Card>
        </div>
      </div>

      {/* Content Authenticity Initiative & C2PA */}
      <div id="c2pa" className="p-8 rounded-2xl bg-background-elevated border border-border space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-status-success" />
          <h3 className="text-lg font-bold text-foreground">
            Content Authenticity Initiative (CAI) & C2PA Standards
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
          TRUTHPIX AI is an active proponent of Coalition for Content Provenance and Authenticity (C2PA) open standards. When an image contains JUMBF metadata manifests cryptographically signed by camera hardware (e.g., Leica, Nikon, Sony) or certified software, our engine validates the public key trust chain to establish verified provenance.
        </p>
      </div>
    </div>
  );
}
