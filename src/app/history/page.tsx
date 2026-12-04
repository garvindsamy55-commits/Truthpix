'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ForensicResult } from '@/lib/types';
import { loadInvestigations, deleteInvestigation } from '@/lib/storage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';
import {
  Search,
  Filter,
  Grid,
  List,
  Eye,
  FileText,
  Trash2,
  Download,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export default function HistoryPage() {
  const [investigations, setInvestigations] = useState<ForensicResult[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [assessmentFilter, setAssessmentFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'confidence'>('newest');

  useEffect(() => {
    setInvestigations(loadInvestigations());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Permanently delete this investigation record?')) {
      deleteInvestigation(id);
      setInvestigations(loadInvestigations());
    }
  };

  const filtered = investigations
    .filter((item) => {
      const matchSearch =
        item.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchFilter =
        assessmentFilter === 'ALL' || item.overallAssessment === assessmentFilter;
      return matchSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      if (sortBy === 'oldest') return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      return b.overallConfidence - a.overallConfidence;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[11px] font-mono text-accent-highlight">
            HISTORICAL DOSSIERS
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Investigation Archive
          </h1>
          <p className="text-xs text-foreground-secondary font-mono">
            Filter, search, inspect, and export previous digital forensic reports
          </p>
        </div>

        <Link href="/analyze">
          <Button variant="primary" size="sm" className="gap-2 font-mono text-xs">
            <PlusCircle className="w-4 h-4" />
            New Investigation
          </Button>
        </Link>
      </div>

      {/* Filter and Control Bar */}
      <div className="p-4 rounded-xl border border-border bg-background-card flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs font-mono">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-foreground-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by filename or investigation ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-background-elevated border border-border rounded-lg pl-9 pr-4 py-2 text-foreground focus:outline-none focus:border-accent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={assessmentFilter}
            onChange={(e) => setAssessmentFilter(e.target.value)}
            className="bg-background-elevated border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
          >
            <option value="ALL">All Outcomes</option>
            <option value="LIKELY_AI_GENERATED">Likely AI-Generated</option>
            <option value="LIKELY_AUTHENTIC">Likely Authentic</option>
            <option value="POSSIBLY_MANIPULATED">Possibly Manipulated</option>
            <option value="INCONCLUSIVE">Inconclusive</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-background-elevated border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="confidence">Sort: Highest Confidence</option>
          </select>

          <div className="flex items-center bg-background-elevated rounded-lg p-0.5 border border-border">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-accent text-white' : 'text-foreground-secondary hover:text-foreground'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list' ? 'bg-accent text-white' : 'text-foreground-secondary hover:text-foreground'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results View: Grid or List */}
      {filtered.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden border border-border bg-background-card hover:border-accent/40 transition-all flex flex-col group"
              >
                <div className="relative aspect-[16/10] w-full bg-background overflow-hidden border-b border-border">
                  <img
                    src={item.originalImageUrl}
                    alt={item.filename}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge outcome={item.overallAssessment} size="sm" />
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-background/80 backdrop-blur-sm border border-border text-[10px] font-mono text-foreground">
                    {item.overallConfidence}% Confidence
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-accent block">
                      {item.id}
                    </span>
                    <h3 className="font-semibold text-sm text-foreground truncate" title={item.filename}>
                      {item.filename}
                    </h3>
                    <p className="text-[11px] text-foreground-secondary font-mono">
                      {formatDate(item.timestamp)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Link href={`/report/${item.id}`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs font-mono gap-1">
                          <FileText className="w-3 h-3" />
                          Dossier
                        </Button>
                      </Link>
                      <Link href={`/analyze?id=${item.id}`}>
                        <Button variant="secondary" size="sm" className="h-7 text-xs font-mono gap-1">
                          <Eye className="w-3 h-3" />
                          Inspect
                        </Button>
                      </Link>
                    </div>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded text-foreground-secondary hover:text-status-danger transition-colors"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          /* List Mode */
          <div className="rounded-xl border border-border bg-background-card overflow-hidden">
            <div className="divide-y divide-border">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-background-elevated/40 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.originalImageUrl}
                      alt={item.filename}
                      className="w-12 h-12 rounded-lg object-cover border border-border shrink-0 bg-background"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-accent-highlight">
                          {item.id}
                        </span>
                        <Badge outcome={item.overallAssessment} size="sm" />
                      </div>
                      <h4 className="text-sm font-semibold text-foreground truncate max-w-sm">
                        {item.filename}
                      </h4>
                      <p className="text-[11px] text-foreground-secondary font-mono">
                        {formatDate(item.timestamp)} • {item.metadata.formattedSize}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="font-mono text-xs font-bold text-foreground">
                      {item.overallConfidence}%
                    </span>
                    <Link href={`/report/${item.id}`}>
                      <Button variant="outline" size="sm" className="text-xs font-mono gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        Report
                      </Button>
                    </Link>
                    <Link href={`/analyze?id=${item.id}`}>
                      <Button variant="secondary" size="sm" className="text-xs font-mono gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        Inspect
                      </Button>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded text-foreground-secondary hover:text-status-danger transition-colors"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      ) : (
        /* Empty State */
        <Card className="p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-background-elevated border border-border flex items-center justify-center mx-auto text-foreground-secondary">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="text-base font-semibold text-foreground">
              No Investigations Found
            </h3>
            <p className="text-xs text-foreground-secondary">
              No previous image analyses match your current search or filter query.
            </p>
          </div>
          <Link href="/analyze">
            <Button variant="primary" size="sm" className="gap-2">
              <PlusCircle className="w-4 h-4" />
              Start an Investigation
            </Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
