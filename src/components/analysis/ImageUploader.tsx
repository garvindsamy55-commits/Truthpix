'use client';

import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SampleImagesSelector } from './SampleImagesSelector';
import { SampleInvestigationPreset } from '@/lib/forensics/sampleData';
import { UploadCloud, Image as ImageIcon, X, Sparkles, AlertCircle, FileCheck } from 'lucide-react';
import { formatBytes } from '@/lib/utils';

interface ImageUploaderProps {
  onStartAnalysis: (file: File) => void;
  onSelectPreset: (preset: SampleInvestigationPreset) => void;
}

export function ImageUploader({ onStartAnalysis, onSelectPreset }: ImageUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileDimensions, setFileDimensions] = useState<{ width: number; height: number } | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const validateAndProcessFile = (file: File) => {
    setValidationError(null);

    // Format check
    if (!acceptedFormats.includes(file.type)) {
      setValidationError('Unsupported format. Please upload JPG, PNG, or WEBP images.');
      return;
    }

    // Size limit check (e.g. 50 MB)
    if (file.size > 50 * 1024 * 1024) {
      setValidationError('File size exceeds the 50MB limit.');
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Read natural dimensions
    const img = new Image();
    img.onload = () => {
      setFileDimensions({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.src = url;
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setFileDimensions(null);
    setValidationError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Upload Zone Card */}
      <Card
        className={`p-8 sm:p-12 border-2 border-dashed transition-all relative ${
          dragActive
            ? 'border-accent bg-accent/10 shadow-2xl shadow-accent/20'
            : 'border-border bg-background-card/90 hover:border-accent/40'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload-input"
        />

        {!selectedFile ? (
          /* Empty Drag & Drop State */
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-background-elevated border border-border flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
              <UploadCloud className="w-8 h-8 text-accent animate-pulse" />
            </div>

            <div className="space-y-1.5 max-w-md">
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                Start an Image Investigation
              </h3>
              <p className="text-xs text-foreground-secondary leading-relaxed">
                Upload an image to inspect its authenticity, frequency spectrum, compression history, and forensic characteristics.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => fileInputRef.current?.click()}
                className="gap-2"
              >
                <ImageIcon className="w-4 h-4" />
                Browse File
              </Button>
              <span className="text-xs text-foreground-secondary font-mono">
                or drag & drop here
              </span>
            </div>

            <div className="pt-4 flex items-center gap-3 text-[11px] font-mono text-foreground-secondary/70">
              <span>SUPPORTED: JPG, JPEG, PNG, WEBP</span>
              <span>•</span>
              <span>MAX SIZE: 50MB</span>
            </div>
          </div>
        ) : (
          /* Selected File Preview State */
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-background-elevated border border-border">
              {previewUrl && (
                <div className="relative w-36 h-28 rounded-lg overflow-hidden border border-border shrink-0 bg-background">
                  <img
                    src={previewUrl}
                    alt="Inspection target"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-forensic-grid opacity-30 pointer-events-none" />
                </div>
              )}

              <div className="flex-1 space-y-2 text-center sm:text-left overflow-hidden">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <FileCheck className="w-4 h-4 text-status-success shrink-0" />
                  <span className="text-sm font-semibold text-foreground truncate" title={selectedFile.name}>
                    {selectedFile.name}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-foreground-secondary justify-center sm:justify-start">
                  <span>Size: {formatBytes(selectedFile.size)}</span>
                  <span>•</span>
                  <span>Type: {selectedFile.type || 'image/jpeg'}</span>
                  {fileDimensions && (
                    <>
                      <span>•</span>
                      <span>Dimensions: {fileDimensions.width} × {fileDimensions.height}</span>
                    </>
                  )}
                </div>

                <div className="text-[11px] font-mono text-status-success flex items-center gap-1 justify-center sm:justify-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
                  Container validated. Ready for multi-engine pipeline.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs"
                >
                  Replace
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleRemoveImage}
                  className="text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Run Forensic Analysis CTA */}
            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onStartAnalysis(selectedFile)}
                className="w-full sm:w-auto gap-2 text-sm shadow-xl shadow-accent/25"
              >
                <Sparkles className="w-4 h-4" />
                Run Forensic Analysis
              </Button>
            </div>
          </div>
        )}

        {/* Validation Error Alert */}
        {validationError && (
          <div className="mt-4 p-3 rounded-lg bg-status-danger/10 border border-status-danger/30 text-status-danger text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}
      </Card>

      {/* Preset Test Images */}
      <SampleImagesSelector onSelectPreset={onSelectPreset} />
    </div>
  );
}
