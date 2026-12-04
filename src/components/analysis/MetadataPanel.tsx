import React from 'react';
import { MetadataRecord } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Camera, Calendar, Hash, ShieldCheck, AlertTriangle, FileCode, HardDrive } from 'lucide-react';

interface MetadataPanelProps {
  metadata: MetadataRecord;
}

export function MetadataPanel({ metadata }: MetadataPanelProps) {
  return (
    <Card className="p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
          <FileCode className="w-4 h-4 text-accent" />
          Container & Metadata Inspector
        </h4>
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
          metadata.hasExif ? 'bg-status-success/10 text-status-success border border-status-success/30' : 'bg-slate-800 text-slate-400 border border-slate-700'
        }`}>
          {metadata.hasExif ? 'EXIF PRESENT' : 'NO EXIF HEADER'}
        </span>
      </div>

      {/* Core File Information */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-background-elevated border border-border">
          <span className="text-[10px] text-foreground-secondary block">Filename</span>
          <span className="text-foreground font-semibold truncate block mt-0.5" title={metadata.filename}>
            {metadata.filename}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-background-elevated border border-border">
          <span className="text-[10px] text-foreground-secondary block">File Size</span>
          <span className="text-foreground font-semibold block mt-0.5">
            {metadata.formattedSize}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-background-elevated border border-border">
          <span className="text-[10px] text-foreground-secondary block">Dimensions</span>
          <span className="text-foreground font-semibold block mt-0.5">
            {metadata.dimensions.width} × {metadata.dimensions.height}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-background-elevated border border-border">
          <span className="text-[10px] text-foreground-secondary block">Aspect Ratio</span>
          <span className="text-foreground font-semibold block mt-0.5">
            {metadata.aspectRatio}
          </span>
        </div>
      </div>

      {/* Camera Hardware & Optics Info */}
      <div className="space-y-2">
        <span className="text-xs font-mono text-foreground-secondary uppercase tracking-wider block">
          Hardware & Software Payload
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-background-elevated border border-border space-y-1">
            <span className="text-[10px] font-mono text-accent flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              Camera Hardware Body
            </span>
            <p className="text-sm font-semibold text-foreground">
              {metadata.cameraMake ? `${metadata.cameraMake} ${metadata.cameraModel || ''}` : 'Not Detected'}
            </p>
            {metadata.lensModel && (
              <p className="text-[11px] text-foreground-secondary font-mono">
                Lens: {metadata.lensModel}
              </p>
            )}
            {metadata.fNumber && (
              <p className="text-[10px] text-foreground-secondary font-mono">
                {metadata.exposureTime} | {metadata.fNumber} | ISO {metadata.iso} | {metadata.focalLength}
              </p>
            )}
          </div>

          <div className="p-3 rounded-lg bg-background-elevated border border-border space-y-1">
            <span className="text-[10px] font-mono text-accent flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Software & Capture Timing
            </span>
            <p className="text-sm font-semibold text-foreground truncate" title={metadata.software}>
              {metadata.software || 'No Software Header'}
            </p>
            <p className="text-[11px] text-foreground-secondary font-mono">
              Timestamp: {metadata.dateTimeOriginal || 'Not recorded'}
            </p>
          </div>
        </div>
      </div>

      {/* Content Credentials / C2PA Manifest */}
      <div className="p-3.5 rounded-lg border border-border bg-background-secondary/60 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-foreground flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            Content Credentials (C2PA / CAI Manifest)
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
            metadata.c2paPresent
              ? 'bg-status-success/15 text-status-success border border-status-success/30'
              : 'bg-slate-800 text-slate-400'
          }`}>
            {metadata.c2paPresent ? 'AUTHENTICATED C2PA' : 'NO C2PA PAYLOAD'}
          </span>
        </div>

        {metadata.c2paPresent && metadata.c2paManifest ? (
          <div className="space-y-1 text-xs text-foreground-secondary font-mono pt-1">
            <p>Issuer: <span className="text-foreground">{metadata.c2paManifest.issuer}</span></p>
            <p>Generator: <span className="text-foreground">{metadata.c2paManifest.claimGenerator}</span></p>
            <p>Validation: <span className="text-status-success uppercase">{metadata.c2paManifest.validationStatus}</span></p>
          </div>
        ) : (
          <p className="text-[11px] text-foreground-secondary leading-relaxed">
            No JUMBF cryptographic provenance manifest was detected. Note that missing provenance is standard for consumer web images and does not alone signify manipulation.
          </p>
        )}
      </div>

      {/* Cryptographic SHA-256 Hash */}
      <div className="p-3 rounded-lg bg-background-elevated border border-border flex items-center gap-3">
        <Hash className="w-4 h-4 text-foreground-secondary shrink-0" />
        <div className="overflow-hidden">
          <span className="text-[10px] font-mono text-foreground-secondary uppercase block">
            Cryptographic SHA-256 Digest
          </span>
          <code className="text-[11px] font-mono text-accent-highlight block truncate" title={metadata.sha256}>
            {metadata.sha256}
          </code>
        </div>
      </div>

      {/* Strict Forensic Warning Notice */}
      <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-2 text-[11px] text-yellow-200/90 leading-relaxed">
        <AlertTriangle className="w-4 h-4 text-status-warning shrink-0 mt-0.5" />
        <p>
          Forensic Rule: Never infer camera manufacturer, photographer identity, or authenticity solely from missing metadata. Social media platforms automatically scrub EXIF headers upon upload.
        </p>
      </div>
    </Card>
  );
}
