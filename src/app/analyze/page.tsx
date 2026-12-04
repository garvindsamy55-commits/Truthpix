'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ForensicResult } from '@/lib/types';
import { runForensicAnalysis } from '@/lib/forensics/engine';
import { SAMPLE_PRESETS, SampleInvestigationPreset } from '@/lib/forensics/sampleData';
import { addInvestigation, getInitialInvestigations, loadInvestigations } from '@/lib/storage';
import { ImageUploader } from '@/components/analysis/ImageUploader';
import { AnalysisProgress } from '@/components/analysis/AnalysisProgress';
import { ConfidenceIndicator } from '@/components/analysis/ConfidenceIndicator';
import { ForensicViewer } from '@/components/analysis/ForensicViewer';
import { EvidenceCard } from '@/components/analysis/EvidenceCard';
import { MetadataPanel } from '@/components/analysis/MetadataPanel';
import { ReportExporter } from '@/components/analysis/ReportExporter';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Shield,
  Sparkles,
  Layers,
  History,
  FileText,
  Key,
  Settings,
  HelpCircle,
  User,
  PlusCircle,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Info,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

function AnalyzeWorkspace() {
  const [workspaceState, setWorkspaceState] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [analysisResult, setAnalysisResult] = useState<ForensicResult | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [stepMessage, setStepMessage] = useState<string>('Initializing forensic environment...');
  const [percentProgress, setPercentProgress] = useState<number>(0);

  // Check URL params for preset or existing report ID
  const searchParams = useSearchParams();

  useEffect(() => {
    const presetId = searchParams.get('preset');
    const loadId = searchParams.get('id');

    if (presetId) {
      const found = SAMPLE_PRESETS.find((p) => p.id === presetId);
      if (found) handleSelectPreset(found);
    } else if (loadId) {
      const items = loadInvestigations();
      const existing = items.find((i) => i.id === loadId);
      if (existing) {
        setAnalysisResult(existing);
        setWorkspaceState('results');
      }
    }
  }, [searchParams]);

  // Handle uploading a user file
  const handleStartAnalysis = async (file: File) => {
    setWorkspaceState('analyzing');
    setActiveStepIndex(0);
    setPercentProgress(5);

    try {
      const result = await runForensicAnalysis(file, file.name, (msg, pct) => {
        setStepMessage(msg);
        setPercentProgress(pct);
        if (pct < 20) setActiveStepIndex(0);
        else if (pct < 35) setActiveStepIndex(1);
        else if (pct < 50) setActiveStepIndex(2);
        else if (pct < 65) setActiveStepIndex(3);
        else if (pct < 80) setActiveStepIndex(4);
        else if (pct < 92) setActiveStepIndex(5);
        else setActiveStepIndex(6);
      });

      // Save to investigations store
      addInvestigation(result);
      setAnalysisResult(result);
      setTimeout(() => {
        setWorkspaceState('results');
      }, 500);
    } catch (error) {
      console.error('Forensic analysis failed', error);
      alert('Analysis execution encountered an unexpected error. Please check file integrity.');
      setWorkspaceState('upload');
    }
  };

  // Handle selecting a pre-calibrated sample
  const handleSelectPreset = (preset: SampleInvestigationPreset) => {
    setWorkspaceState('analyzing');
    setActiveStepIndex(0);
    setPercentProgress(10);

    const stages = [
      { msg: 'Ingesting container binary...', pct: 15, idx: 0 },
      { msg: 'Extracting metadata & camera markers...', pct: 30, idx: 1 },
      { msg: 'Verifying C2PA digital signatures...', pct: 45, idx: 2 },
      { msg: 'Analyzing ViT patch latent anomalies...', pct: 60, idx: 3 },
      { msg: 'Computing 2D Fast Fourier Transform...', pct: 75, idx: 4 },
      { msg: 'Evaluating Error Level Analysis (ELA)...', pct: 90, idx: 5 },
      { msg: 'Synthesizing evidence & calibration...', pct: 100, idx: 6 },
    ];

    let currentStage = 0;
    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        setStepMessage(stages[currentStage].msg);
        setPercentProgress(stages[currentStage].pct);
        setActiveStepIndex(stages[currentStage].idx);
        currentStage++;
      } else {
        clearInterval(interval);
        // Find existing or construct preset result
        const initial = getInitialInvestigations();
        const found = initial.find((i) => i.filename === preset.sampleResult.metadata?.filename) || initial[0];
        addInvestigation(found);
        setAnalysisResult(found);
        setWorkspaceState('results');
      }
    }, 380);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setWorkspaceState('upload');
  };

  return (
    <div className="flex flex-col flex-1 bg-background">
      {/* TOP NAVIGATION / WORKSPACE HUD BAR */}
      <div className="border-b border-border bg-background-elevated/70 px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
            <span className="text-foreground font-semibold">INVESTIGATION WORKSPACE</span>
          </div>
          {analysisResult && (
            <>
              <span className="text-border">/</span>
              <span className="text-accent-highlight font-bold">{analysisResult.id}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-foreground-secondary">
            <span>ENGINE STATUS:</span>
            <span className="text-status-success font-semibold">CALIBRATED (v2.4)</span>
          </div>
          <Link href="/about" className="text-foreground-secondary hover:text-foreground">
            <HelpCircle className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1">
        {/* LEFT WORKSPACE SIDEBAR (DESKTOP) */}
        <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-background-secondary/70 p-4 space-y-6">
          <Button
            variant="primary"
            size="sm"
            onClick={handleReset}
            className="w-full justify-start gap-2 text-xs font-mono"
          >
            <PlusCircle className="w-4 h-4" />
            New Investigation
          </Button>

          <nav className="space-y-1 text-xs">
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated transition-colors"
            >
              <Activity className="w-4 h-4 text-accent" />
              <span>Overview Dashboard</span>
            </Link>
            <button
              onClick={() => setWorkspaceState(analysisResult ? 'results' : 'upload')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg bg-accent/15 text-accent-highlight font-semibold border border-accent/30 text-left"
            >
              <Sparkles className="w-4 h-4" />
              <span>Image Analysis</span>
            </button>
            <Link
              href="/history"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated transition-colors"
            >
              <History className="w-4 h-4 text-accent" />
              <span>Investigation History</span>
            </Link>
            <Link
              href="/api"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated transition-colors"
            >
              <Key className="w-4 h-4 text-accent" />
              <span>API Integration</span>
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated transition-colors"
            >
              <Settings className="w-4 h-4 text-accent" />
              <span>Account & Retention</span>
            </Link>
          </nav>

          {/* Quick System Diagnostics Widget */}
          <div className="mt-auto p-3 rounded-xl bg-background-card border border-border space-y-2">
            <span className="text-[10px] font-mono text-foreground-secondary uppercase tracking-wider block">
              Forensic Sensors
            </span>
            <div className="space-y-1 text-[11px] font-mono">
              <div className="flex justify-between text-foreground-secondary">
                <span>ViT Latent Adapter</span>
                <span className="text-status-success">ACTIVE</span>
              </div>
              <div className="flex justify-between text-foreground-secondary">
                <span>2D FFT Kernel</span>
                <span className="text-status-success">ACTIVE</span>
              </div>
              <div className="flex justify-between text-foreground-secondary">
                <span>C2PA JUMBF Parser</span>
                <span className="text-status-success">READY</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN INTERACTIVE WORKSPACE AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* STATE 1: UPLOAD & PRESET SELECTION */}
          {workspaceState === 'upload' && (
            <div className="max-w-5xl mx-auto py-6">
              <ImageUploader
                onStartAnalysis={handleStartAnalysis}
                onSelectPreset={handleSelectPreset}
              />
            </div>
          )}

          {/* STATE 2: MULTI-STAGE ANALYSIS IN PROGRESS */}
          {workspaceState === 'analyzing' && (
            <div className="max-w-4xl mx-auto py-16">
              <AnalysisProgress
                currentStepIndex={activeStepIndex}
                stepMessage={stepMessage}
                percent={percentProgress}
              />
            </div>
          )}

          {/* STATE 3: FORENSIC RESULTS DASHBOARD */}
          {workspaceState === 'results' && analysisResult && (
            <div className="max-w-6xl mx-auto space-y-8 pb-16">
              {/* RESULT HEADER */}
              <div className="p-6 rounded-2xl border border-border bg-background-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-status-success font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      INVESTIGATION COMPLETED
                    </span>
                    <span className="text-border">|</span>
                    <span className="font-mono text-xs text-foreground-secondary">
                      {analysisResult.id}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    Forensic Assessment Dossier
                  </h2>
                  <p className="text-xs text-foreground-secondary font-mono">
                    Target: {analysisResult.filename} • Analyzed in {analysisResult.processingDurationMs}ms
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Badge outcome={analysisResult.overallAssessment} size="lg" />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    className="text-xs font-mono"
                  >
                    New Upload
                  </Button>
                </div>
              </div>

              {/* CENTRAL RESULT & GAUGE SECTION */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <ConfidenceIndicator
                    outcome={analysisResult.overallAssessment}
                    confidence={analysisResult.overallConfidence}
                    isCalibrated={analysisResult.isCalibrated}
                    demoMode={analysisResult.demoMode}
                  />
                </div>

                {/* Synthesis Summary Card */}
                <div className="lg:col-span-7 p-6 rounded-2xl border border-border bg-background-card flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-accent-highlight flex items-center gap-2">
                      <Info className="w-4 h-4 text-accent" />
                      Evidentiary Synthesis Summary
                    </h3>
                    <p className="text-sm text-foreground leading-relaxed">
                      {analysisResult.evidenceBreakdown.engineA.summary}
                    </p>
                    <p className="text-xs text-foreground-secondary leading-relaxed">
                      Cross-examination against 2D Fourier frequency distribution indicates{' '}
                      {analysisResult.evidenceBreakdown.engineB.verdict.toLowerCase()}.
                      {analysisResult.metadata.hasExif
                        ? ` Metadata inspection revealed ${analysisResult.metadata.cameraMake || analysisResult.metadata.software || 'headers'}.`
                        : ' No camera hardware EXIF tags were recovered.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                    <span className="text-foreground-secondary">
                      SHA-256 Digest: {analysisResult.metadata.sha256.substring(0, 16)}...
                    </span>
                    <Link
                      href={`/report/${analysisResult.id}`}
                      className="text-accent hover:text-accent-secondary font-semibold flex items-center gap-1"
                    >
                      Print Full Forensic Report <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* INTERACTIVE FORENSIC IMAGE VIEWER (5 TABS) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-foreground">
                    Multi-Spectral Visual Inspector
                  </h3>
                  <span className="text-xs font-mono text-foreground-secondary">
                    Zoom, inspect bounding boxes, or toggle split comparison
                  </span>
                </div>
                <ForensicViewer result={analysisResult} />
              </div>

              {/* 5 INDIVIDUAL EVIDENCE MODULE CARDS (A - E) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-foreground">
                    Independent Evidence Breakdown
                  </h3>
                  <span className="text-xs font-mono text-accent">
                    5 Specialized Evaluators
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <EvidenceCard evidence={analysisResult.evidenceBreakdown.engineA} />
                  <EvidenceCard evidence={analysisResult.evidenceBreakdown.engineB} />
                  <EvidenceCard evidence={analysisResult.evidenceBreakdown.engineC} />
                  <EvidenceCard evidence={analysisResult.evidenceBreakdown.engineD} />
                  <EvidenceCard evidence={analysisResult.evidenceBreakdown.engineE} />
                </div>
              </div>

              {/* METADATA & CONTAINER INSPECTOR */}
              <MetadataPanel metadata={analysisResult.metadata} />

              {/* FINAL EVIDENCE SUMMARY & LEGAL LIMITATIONS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Supporting & Conflicting Evidence */}
                <Card className="p-6 space-y-4">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success" />
                    Corroborating Evidence Points
                  </h4>
                  <ul className="space-y-2 text-xs text-foreground-secondary">
                    {analysisResult.supportingEvidence.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-status-success mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {analysisResult.conflictingEvidence.length > 0 && (
                    <div className="pt-3 border-t border-border">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-status-warning flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-status-warning" />
                        Conflicting Indicators
                      </h4>
                      <ul className="space-y-1.5 text-xs text-foreground-secondary">
                        {analysisResult.conflictingEvidence.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-status-warning mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>

                {/* Model Limitations & Next Investigative Steps */}
                <Card className="p-6 space-y-4">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-accent" />
                    Model Limitations & Next Steps
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-1.5 text-xs text-foreground-secondary">
                      <span className="font-mono text-[11px] text-foreground font-semibold block">
                        Forensic Methodology Constraints:
                      </span>
                      {analysisResult.modelLimitations.map((lim, idx) => (
                        <p key={idx} className="text-[11px] leading-relaxed">
                          • {lim}
                        </p>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-border space-y-1.5">
                      <span className="font-mono text-[11px] text-accent font-semibold block">
                        Recommended Next Investigative Steps:
                      </span>
                      <ul className="space-y-1 text-xs text-foreground-secondary">
                        {analysisResult.suggestedNextSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>

              {/* BOTTOM EXPORT & ACTIONS BAR */}
              <ReportExporter
                result={analysisResult}
                onReset={handleReset}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center p-12 text-center text-xs font-mono text-foreground-secondary">
          Initializing investigation workspace environment...
        </div>
      }
    >
      <AnalyzeWorkspace />
    </Suspense>
  );
}
