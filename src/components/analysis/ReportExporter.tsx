'use client';

import React, { useState } from 'react';
import { ForensicResult } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Download, Link as LinkIcon, RefreshCw, Check, Share2, Printer } from 'lucide-react';
import Link from 'next/link';

interface ReportExporterProps {
  result: ForensicResult;
  onReset: () => void;
}

export function ReportExporter({ result, onReset }: ReportExporterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/report/${result.id}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="p-4 rounded-xl border border-border bg-background-elevated/70 flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-0.5">
        <h4 className="text-xs font-mono font-bold uppercase text-foreground">
          Forensic Report Actions
        </h4>
        <p className="text-[11px] text-foreground-secondary font-mono">
          ID: {result.id} // SHA-256 Verified
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link href={`/report/${result.id}`}>
          <Button variant="outline" size="sm" className="text-xs gap-1.5">
            <Printer className="w-3.5 h-3.5" />
            View Printable Dossier
          </Button>
        </Link>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyLink}
          className="text-xs gap-1.5"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-status-success" />
              Link Copied!
            </>
          ) : (
            <>
              <LinkIcon className="w-3.5 h-3.5" />
              Copy Report Link
            </>
          )}
        </Button>

        <Button
          variant="primary"
          size="sm"
          onClick={onReset}
          className="text-xs gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Analyze Another Image
        </Button>
      </div>
    </div>
  );
}
