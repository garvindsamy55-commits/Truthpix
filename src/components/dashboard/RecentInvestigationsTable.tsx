'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ForensicResult } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { Eye, Search, Filter, ArrowRight, Trash2, FileText } from 'lucide-react';

interface RecentInvestigationsTableProps {
  investigations: ForensicResult[];
  onDelete?: (id: string) => void;
}

export function RecentInvestigationsTable({ investigations, onDelete }: RecentInvestigationsTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [assessmentFilter, setAssessmentFilter] = useState<string>('ALL');

  const filtered = investigations.filter((item) => {
    const matchesSearch =
      item.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      assessmentFilter === 'ALL' || item.overallAssessment === assessmentFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-foreground-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by filename or investigation ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-background-elevated border border-border rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-foreground placeholder:text-foreground-secondary/60 focus:outline-none focus:border-accent"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-foreground-secondary" />
          <select
            value={assessmentFilter}
            onChange={(e) => setAssessmentFilter(e.target.value)}
            className="bg-background-elevated border border-border rounded-lg px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:border-accent"
          >
            <option value="ALL">All Outcomes</option>
            <option value="LIKELY_AI_GENERATED">Likely AI-Generated</option>
            <option value="LIKELY_AUTHENTIC">Likely Authentic</option>
            <option value="POSSIBLY_MANIPULATED">Possibly Manipulated</option>
            <option value="INCONCLUSIVE">Inconclusive</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-border bg-background-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-background-elevated/70 border-b border-border text-foreground-secondary uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Asset</th>
                <th className="py-3 px-4">Investigation ID</th>
                <th className="py-3 px-4">Assessment</th>
                <th className="py-3 px-4">Confidence</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-background-elevated/40 transition-colors group"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.originalImageUrl}
                          alt={item.filename}
                          className="w-10 h-10 rounded-lg object-cover border border-border shrink-0 bg-background"
                        />
                        <div className="overflow-hidden">
                          <span className="font-semibold text-foreground truncate block max-w-[160px]" title={item.filename}>
                            {item.filename}
                          </span>
                          <span className="text-[10px] text-foreground-secondary block">
                            {item.metadata.formattedSize}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-accent-highlight font-bold">
                      {item.id}
                    </td>

                    <td className="py-3 px-4">
                      <Badge outcome={item.overallAssessment} size="sm" />
                    </td>

                    <td className="py-3 px-4 font-bold text-foreground">
                      {item.overallConfidence}%
                    </td>

                    <td className="py-3 px-4 text-foreground-secondary">
                      {formatDate(item.timestamp)}
                    </td>

                    <td className="py-3 px-4 text-right space-x-2">
                      <Link href={`/report/${item.id}`}>
                        <Button variant="outline" size="sm" className="h-7 px-2.5 text-[11px] gap-1">
                          <FileText className="w-3 h-3" />
                          Report
                        </Button>
                      </Link>

                      <Link href={`/analyze?id=${item.id}`}>
                        <Button variant="secondary" size="sm" className="h-7 px-2.5 text-[11px] gap-1">
                          <Eye className="w-3 h-3" />
                          Inspect
                        </Button>
                      </Link>

                      {onDelete && (
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-1.5 rounded text-foreground-secondary hover:text-status-danger transition-colors inline-flex items-center"
                          title="Delete investigation"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-foreground-secondary text-xs">
                    No matching investigations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
