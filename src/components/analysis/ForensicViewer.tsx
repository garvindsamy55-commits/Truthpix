'use client';

import React, { useState } from 'react';
import { ForensicResult, SuspiciousRegion } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sliders,
  Download,
  RotateCcw,
  Layers,
  Sparkles,
  Cpu,
  Activity,
  Crosshair,
  Eye,
} from 'lucide-react';

interface ForensicViewerProps {
  result: ForensicResult;
}

export function ForensicViewer({ result }: ForensicViewerProps) {
  const [activeTab, setActiveTab] = useState<'original' | 'heatmap' | 'noise' | 'fft' | 'regions'>('heatmap');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(0.8);
  const [selectedRegion, setSelectedRegion] = useState<SuspiciousRegion | null>(null);

  // Determine active visual overlay URL
  const getOverlayUrl = () => {
    switch (activeTab) {
      case 'heatmap':
        return result.heatmapImageUrl || result.originalImageUrl;
      case 'noise':
        return result.noiseAnalysisUrl || result.originalImageUrl;
      case 'fft':
        return result.frequencySpectrumUrl || result.originalImageUrl;
      case 'regions':
        return result.suspiciousRegionsUrl || result.originalImageUrl;
      case 'original':
      default:
        return result.originalImageUrl;
    }
  };

  const handleDownloadVisualization = () => {
    const link = document.createElement('a');
    link.href = getOverlayUrl();
    link.download = `truthpix_${result.id}_${activeTab}.png`;
    link.click();
  };

  return (
    <Card className="overflow-hidden border border-border bg-background-card flex flex-col">
      {/* Top Toolbar: Tabs & Controls */}
      <div className="p-3 border-b border-border bg-background-elevated/70 flex flex-wrap items-center justify-between gap-3">
        {/* Forensic Visualization Tabs */}
        <div className="flex items-center gap-1 bg-background p-1 rounded-lg border border-border">
          <button
            onClick={() => {
              setActiveTab('original');
              setCompareMode(false);
            }}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeTab === 'original' ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Original Image
          </button>

          <button
            onClick={() => setActiveTab('heatmap')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeTab === 'heatmap' ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Heatmap
          </button>

          <button
            onClick={() => setActiveTab('noise')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeTab === 'noise' ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            Noise Residual (PRNU)
          </button>

          <button
            onClick={() => setActiveTab('fft')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeTab === 'fft' ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            2D FFT Spectrum
          </button>

          <button
            onClick={() => setActiveTab('regions')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeTab === 'regions' ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            Suspicious Regions ({result.regions.length})
          </button>
        </div>

        {/* Viewport Control Tools */}
        <div className="flex items-center gap-2">
          {/* Compare Slider Toggle */}
          {activeTab !== 'original' && (
            <button
              onClick={() => setCompareMode(!compareMode)}
              className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors flex items-center gap-1.5 ${
                compareMode ? 'bg-accent/20 border-accent text-accent-highlight' : 'bg-background border-border text-foreground-secondary hover:text-foreground'
              }`}
              title="Toggle Before/After Comparison Splitter"
            >
              <Sliders className="w-3.5 h-3.5" />
              Compare Split
            </button>
          )}

          {/* Zoom Buttons */}
          <div className="flex items-center bg-background rounded border border-border">
            <button
              onClick={() => setZoomLevel((prev) => Math.max(0.75, prev - 0.25))}
              className="p-1.5 text-foreground-secondary hover:text-foreground"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-mono text-foreground">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((prev) => Math.min(2.5, prev + 0.25))}
              className="p-1.5 text-foreground-secondary hover:text-foreground"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1.5 text-foreground-secondary hover:text-foreground border-l border-border"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Export Layer Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadVisualization}
            className="h-8 px-2.5 text-xs font-mono"
            title="Download current forensic layer"
          >
            <Download className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-background overflow-hidden select-none flex items-center justify-center p-2">
        {/* Forensic grid background */}
        <div className="absolute inset-0 bg-forensic-grid opacity-30 pointer-events-none" />

        {/* Zoom Transform Wrapper */}
        <div
          className="relative max-w-full max-h-full transition-transform duration-200"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Base Layer: Original Image */}
          <img
            src={result.originalImageUrl}
            alt="Original Image Inspection"
            className="max-h-[500px] w-auto object-contain rounded shadow-lg block"
          />

          {/* Overlay Layer (Heatmap / Noise / FFT / ELA) */}
          {activeTab !== 'original' && !compareMode && (
            <img
              src={getOverlayUrl()}
              alt={`${activeTab} visualization`}
              className="absolute inset-0 w-full h-full object-contain pointer-events-none mix-blend-screen transition-opacity duration-300"
              style={{ opacity: overlayOpacity }}
            />
          )}

          {/* Split Compare Mode */}
          {activeTab !== 'original' && compareMode && (
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={getOverlayUrl()}
                alt="Comparison Overlay"
                className="w-full h-full object-contain mix-blend-screen"
                style={{ opacity: overlayOpacity }}
              />
            </div>
          )}

          {/* Interactive Bounding Boxes for Suspicious Regions */}
          {activeTab === 'regions' &&
            result.regions.map((region) => (
              <div
                key={region.id}
                onClick={() => setSelectedRegion(region)}
                className={`absolute border-2 cursor-pointer transition-all ${
                  selectedRegion?.id === region.id
                    ? 'border-red-400 bg-red-500/25 ring-2 ring-red-400'
                    : 'border-yellow-400 bg-yellow-500/15 hover:bg-yellow-500/30'
                }`}
                style={{
                  left: `${region.x}%`,
                  top: `${region.y}%`,
                  width: `${region.width}%`,
                  height: `${region.height}%`,
                }}
              >
                <span className="absolute -top-5 left-0 px-1 py-0.2 rounded bg-background-elevated/90 border border-yellow-400/80 text-[10px] font-mono text-yellow-300 whitespace-nowrap shadow">
                  {region.label} ({region.confidence}%)
                </span>
              </div>
            ))}
        </div>

        {/* Split Comparison Range Slider Overlay */}
        {compareMode && activeTab !== 'original' && (
          <div className="absolute inset-x-8 bottom-6 z-20 flex items-center gap-3 bg-background-card/90 backdrop-blur-md px-4 py-2 rounded-xl border border-border">
            <span className="text-[11px] font-mono text-foreground-secondary">ORIGINAL</span>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="w-full accent-accent cursor-pointer"
            />
            <span className="text-[11px] font-mono text-accent-highlight uppercase">
              {activeTab}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Viewer Control Bar: Opacity & Region Details */}
      <div className="p-3 border-t border-border bg-background-elevated/40 flex flex-wrap items-center justify-between gap-4 text-xs">
        {/* Layer Opacity Slider */}
        {activeTab !== 'original' && !compareMode && (
          <div className="flex items-center gap-3">
            <span className="font-mono text-foreground-secondary text-[11px]">
              LAYER OPACITY:
            </span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={overlayOpacity}
              onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
              className="w-28 accent-accent cursor-pointer"
            />
            <span className="font-mono text-foreground text-[11px]">
              {Math.round(overlayOpacity * 100)}%
            </span>
          </div>
        )}

        {/* Selected Region Quick Callout */}
        {selectedRegion ? (
          <div className="flex items-center gap-2 text-[11px] font-mono bg-background-elevated px-2.5 py-1 rounded border border-border">
            <span className="text-yellow-400 font-semibold">{selectedRegion.label}:</span>
            <span className="text-foreground-secondary">{selectedRegion.description}</span>
          </div>
        ) : (
          <div className="text-[11px] font-mono text-foreground-secondary">
            MODE: {activeTab.toUpperCase()} // RES: {result.metadata.dimensions.width}×{result.metadata.dimensions.height}
          </div>
        )}
      </div>
    </Card>
  );
}
