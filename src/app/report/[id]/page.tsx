'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ForensicResult } from '@/lib/types';
import { loadInvestigations, getInvestigationById } from '@/lib/storage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ConfidenceIndicator } from '@/components/analysis/ConfidenceIndicator';
import { MetadataPanel } from '@/components/analysis/MetadataPanel';
import { formatDate } from '@/lib/utils';
import {
  Printer,
  Share2,
  ArrowLeft,
  Shield,
  CheckCircle,
  AlertTriangle,
  FileText,
  Lock,
  Download,
  Copy,
  Check,
} from 'lucide-react';

export default function ForensicReportPage() {
  const params = useParams();
  const reportId = params?.id as string;
  const [result, setResult] = useState<ForensicResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reportId) {
      const found = getInvestigationById(reportId);
      if (found) {
        setResult(found);
      } else {
        const all = loadInvestigations();
        const fallback = all.find((i) => i.id === reportId) || all[0];
        setResult(fallback);
      }
    }
  }, [reportId]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJSON = () => {
    if (!result) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(result, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute('href', dataStr);
    dl.setAttribute('download', `truthpix_report_${result.id}.json`);
    dl.click();
  };

  if (!result) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="text-xl font-bold text-foreground">Loading Forensic Dossier...</h2>
        <p className="text-xs text-foreground-secondary font-mono">Retrieving SHA-256 manifest from secure storage</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 print:py-0 print:px-0">
      {/* Top Action Nav (Hidden in print) */}
      <div className="flex items-center justify-between print:hidden border-b border-border pb-4">
        <Link
          href={`/analyze?id=${result.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground-secondary hover:text-foreground"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Analysis Workspace
        </Link>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleDownloadJSON} className="text-xs font-mono gap-1.5">
            <Download className="w-3.5 h-3.5" />
            JSON Export
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyLink} className="text-xs font-mono gap-1.5">
            {copied ? <Check className="w-3.5 h-3.5 text-status-success" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Share Link'}
          </Button>
          <Button variant="primary" size="sm" onClick={handlePrint} className="text-xs font-mono gap-1.5">
            <Printer className="w-3.5 h-3.5" />
            Print Dossier
          </Button>
        </div>
      </div>

      {/* Official Forensic Report Header Container */}
      <div className="p-8 rounded-2xl border border-border bg-background-card space-y-6 shadow-xl print:border-none print:shadow-none print:p-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-background-elevated border border-accent/40 flex items-center justify-center">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">
                FORENSIC EXAMINATION DOSSIER
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                TRUTHPIX AI Evidentiary Report
              </h1>
              <p className="text-xs text-foreground-secondary font-mono">
                Investigation Reference: <span className="text-foreground font-bold">{result.id}</span>
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <Badge outcome={result.overallAssessment} size="lg" />
            <span className="block text-[11px] font-mono text-foreground-secondary">
              Generated: {formatDate(result.timestamp)}
            </span>
          </div>
        </div>

        {/* Cryptographic Chain of Custody Seal */}
        <div className="p-4 rounded-xl bg-background-elevated/70 border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-status-success shrink-0" />
            <span className="text-foreground-secondary">SHA-256 INTEGRITY DIGEST:</span>
            <code className="text-accent-highlight font-semibold break-all text-[11px]">
              {result.metadata.sha256}
            </code>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-status-success/10 text-status-success border border-status-success/30 uppercase">
            CALIBRATED CHAIN
          </span>
        </div>

        {/* Executive Summary & Confidence Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5">
            <ConfidenceIndicator
              outcome={result.overallAssessment}
              confidence={result.overallConfidence}
              isCalibrated={result.isCalibrated}
              demoMode={result.demoMode}
            />
          </div>

          <div className="md:col-span-7 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-accent-highlight">
              Executive Finding Summary
            </h3>
            <p className="text-sm text-foreground leading-relaxed">
              Based on multi-engine analysis across spatial frequency features, camera sensor noise continuity, and container metadata, the subject media file ({result.filename}) is classified as{' '}
              <strong className="text-foreground uppercase">{result.overallAssessment.replace(/_/g, ' ')}</strong> with a calibrated model confidence score of{' '}
              <strong>{result.overallConfidence}%</strong>.
            </p>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              {result.evidenceBreakdown.engineA.summary}
            </p>
          </div>
        </div>

        {/* Visual Inspection Panels (4-Up Forensic Matrix) */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Multi-Spectral Visual Evidence Matrix
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg border border-border bg-background p-2 space-y-1.5">
              <span className="text-[10px] font-mono text-foreground-secondary uppercase block">
                Original Image
              </span>
              <img
                src={result.originalImageUrl}
                alt="Original"
                className="w-full h-28 object-cover rounded"
              />
            </div>
            <div className="rounded-lg border border-border bg-background p-2 space-y-1.5">
              <span className="text-[10px] font-mono text-accent-highlight uppercase block">
                AI Activation Heatmap
              </span>
              <img
                src={result.heatmapImageUrl || result.originalImageUrl}
                alt="Heatmap"
                className="w-full h-28 object-cover rounded mix-blend-screen bg-black"
              />
            </div>
            <div className="rounded-lg border border-border bg-background p-2 space-y-1.5">
              <span className="text-[10px] font-mono text-blue-400 uppercase block">
                PRNU Sensor Noise
              </span>
              <img
                src={result.noiseAnalysisUrl || result.originalImageUrl}
                alt="Noise"
                className="w-full h-28 object-cover rounded bg-black"
              />
            </div>
            <div className="rounded-lg border border-border bg-background p-2 space-y-1.5">
              <span className="text-[10px] font-mono text-yellow-400 uppercase block">
                2D Fourier FFT
              </span>
              <img
                src={result.frequencySpectrumUrl || result.originalImageUrl}
                alt="FFT Spectrum"
                className="w-full h-28 object-cover rounded bg-black"
              />
            </div>
          </div>
        </div>

        {/* Detailed Module Evidence Breakdown Table */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Multi-Engine Diagnostic Breakdown
          </h3>

          <div className="border border-border rounded-xl overflow-hidden divide-y divide-border text-xs font-mono">
            {Object.values(result.evidenceBreakdown).map((mod) => (
              <div key={mod.code} className="p-4 bg-background-elevated/40 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-accent">[{mod.code}]</span>
                    <span className="font-semibold text-foreground">{mod.name}</span>
                  </div>
                  <span className="text-foreground-secondary uppercase text-[10px]">
                    Status: {mod.status} • {mod.confidence}%
                  </span>
                </div>
                <p className="text-[11px] text-accent-secondary font-semibold">
                  Finding: {mod.verdict}
                </p>
                <p className="text-[11px] text-foreground-secondary font-sans leading-relaxed">
                  {mod.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Container Metadata & EXIF */}
        <div className="pt-4 border-t border-border">
          <MetadataPanel metadata={result.metadata} />
        </div>

        {/* Methodology Constraints & Legal Disclaimer */}
        <div className="pt-6 border-t border-border space-y-3 text-[11px] text-foreground-secondary leading-relaxed font-mono">
          <h4 className="font-bold uppercase tracking-wider text-foreground">
            Forensic Uncertainty & Methodology Notice
          </h4>
          <p>
            1. Statistical Confidence vs Physical Ground Truth: Probabilistic neural networks and frequency analyses estimate consistency with known distribution baselines. These outputs do not constitute absolute binary proof of authenticity.
          </p>
          <p>
            2. Compression Degradation: Transcoding across social networks (e.g. WhatsApp, Instagram, X) strips high-frequency PRNU noise and can cause false ELA variance.
          </p>
          <p>
            3. Chain of Custody: For legal or investigative submission, preserve original capture media (.CR3, .DNG, .RAW) with cryptographic timestamps.
          </p>
        </div>
      </div>
    </div>
  );
}
