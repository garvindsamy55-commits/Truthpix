'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ForensicResult, UserStats } from '@/lib/types';
import { loadInvestigations, computeUserStats, deleteInvestigation } from '@/lib/storage';
import { MetricsSummary } from '@/components/dashboard/MetricsSummary';
import { AssessmentChart } from '@/components/dashboard/AssessmentChart';
import { TimelineChart } from '@/components/dashboard/TimelineChart';
import { RecentInvestigationsTable } from '@/components/dashboard/RecentInvestigationsTable';
import { Button } from '@/components/ui/Button';
import { Sparkles, PlusCircle, History, Shield, ArrowRight, Download } from 'lucide-react';

export default function DashboardPage() {
  const [investigations, setInvestigations] = useState<ForensicResult[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalInvestigations: 0,
    aiGeneratedCount: 0,
    authenticCount: 0,
    manipulatedCount: 0,
    inconclusiveCount: 0,
    storageUsedBytes: 0,
    apiCallsThisMonth: 0,
  });

  useEffect(() => {
    const loaded = loadInvestigations();
    setInvestigations(loaded);
    setStats(computeUserStats(loaded));
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Delete this investigation record permanently?')) {
      deleteInvestigation(id);
      const updated = loadInvestigations();
      setInvestigations(updated);
      setStats(computeUserStats(updated));
    }
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Filename', 'Assessment', 'Confidence', 'Timestamp', 'SHA256'];
    const rows = investigations.map((i) => [
      i.id,
      `"${i.filename}"`,
      i.overallAssessment,
      `${i.overallConfidence}%`,
      i.timestamp,
      i.metadata.sha256,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `truthpix_investigations_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[11px] font-mono text-accent-highlight">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            OPERATIONAL COMMAND CENTER
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Your Investigation Workspace
          </h1>
          <p className="text-xs text-foreground-secondary font-mono">
            Session Analytics • Real-time Forensic Signal Monitoring
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="text-xs font-mono gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>

          <Link href="/analyze">
            <Button variant="primary" size="sm" className="text-xs font-mono gap-1.5 shadow-lg shadow-accent/20">
              <PlusCircle className="w-3.5 h-3.5" />
              New Investigation
            </Button>
          </Link>
        </div>
      </div>

      {/* METRICS SUMMARY CARDS */}
      <MetricsSummary stats={stats} />

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AssessmentChart stats={stats} />
        <TimelineChart investigations={investigations} />
      </div>

      {/* RECENT INVESTIGATIONS SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Recent Image Audits
            </h2>
            <p className="text-xs text-foreground-secondary font-mono">
              Live investigations logged in your local workspace
            </p>
          </div>

          <Link
            href="/history"
            className="text-xs font-mono text-accent hover:text-accent-secondary flex items-center gap-1 font-semibold"
          >
            Full Investigation History <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <RecentInvestigationsTable
          investigations={investigations}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
