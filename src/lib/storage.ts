import { ForensicResult, UserStats } from './types';
import { SAMPLE_PRESETS } from './forensics/sampleData';

const STORAGE_KEY = 'truthpix_investigations_v1';

// Seed initial investigations for rich dashboard and history view
export function getInitialInvestigations(): ForensicResult[] {
  return SAMPLE_PRESETS.map((preset, idx) => {
    const sr = preset.sampleResult;
    return {
      id: `TPX-ARCH-${1000 + idx}`,
      timestamp: new Date(Date.now() - (idx + 1) * 3600000 * 24).toISOString(),
      filename: sr.metadata?.filename || `${preset.id}.jpg`,
      originalImageUrl: preset.thumbnailUrl,
      heatmapImageUrl: preset.thumbnailUrl,
      noiseAnalysisUrl: preset.thumbnailUrl,
      frequencySpectrumUrl: preset.thumbnailUrl,
      suspiciousRegionsUrl: preset.thumbnailUrl,
      regions: sr.regions || [],
      metadata: {
        filename: sr.metadata?.filename || 'sample.jpg',
        filesize: sr.metadata?.filesize || 2048500,
        formattedSize: sr.metadata?.formattedSize || '2.04 MB',
        mimeType: sr.metadata?.mimeType || 'image/jpeg',
        dimensions: sr.metadata?.dimensions || { width: 1920, height: 1080 },
        aspectRatio: sr.metadata?.aspectRatio || '16:9',
        sha256: sr.metadata?.sha256 || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        hasExif: !!sr.metadata?.hasExif,
        cameraMake: sr.metadata?.cameraMake,
        cameraModel: sr.metadata?.cameraModel,
        software: sr.metadata?.software,
        c2paPresent: !!sr.metadata?.c2paPresent,
        c2paManifest: sr.metadata?.c2paManifest,
      },
      overallAssessment: sr.overallAssessment || 'INCONCLUSIVE',
      overallConfidence: sr.overallConfidence || 75,
      isCalibrated: true,
      demoMode: true,
      evidenceBreakdown: {
        engineA: {
          id: 'eng-a',
          name: 'AI Detection Engine',
          code: 'A',
          status: 'completed',
          verdict: sr.overallAssessment === 'LIKELY_AI_GENERATED' ? 'Synthetic Generative Patterns' : 'Natural Photographic Signatures',
          confidence: sr.overallConfidence || 85,
          summary: 'Evaluated deep convolutional and vision transformer spatial anomaly heuristics.',
          details: ['Patch activation variance calculated', 'Residual noise correlation analyzed'],
          metrics: { 'ViT Latent Score': sr.overallAssessment === 'LIKELY_AI_GENERATED' ? 0.89 : 0.12 },
        },
        engineB: {
          id: 'eng-b',
          name: 'Frequency-Domain Analysis',
          code: 'B',
          status: 'completed',
          verdict: sr.overallAssessment === 'LIKELY_AI_GENERATED' ? 'High-Frequency Spikes Detected' : 'Continuous 1/f Power Decay',
          confidence: 88,
          summary: '2D Discrete Fourier Transform calculated across spatial frequencies.',
          details: ['Radial power spectrum slope analyzed', 'Periodic grid spikes inspected'],
          metrics: { 'FFT Grid Spikes': sr.overallAssessment === 'LIKELY_AI_GENERATED' ? 'Positive' : 'None' },
        },
        engineC: {
          id: 'eng-c',
          name: 'Metadata & EXIF Inspection',
          code: 'C',
          status: sr.metadata?.hasExif ? 'completed' : 'warning',
          verdict: sr.metadata?.hasExif ? `EXIF Present (${sr.metadata.cameraMake || 'Software'})` : 'No Metadata Headers',
          confidence: sr.metadata?.hasExif ? 90 : 35,
          summary: 'TIFF, IPTC, and XMP container payload inspected.',
          details: [`Hardware: ${sr.metadata?.cameraMake || 'None'}`, `Software: ${sr.metadata?.software || 'None'}`],
          metrics: { 'EXIF Found': !!sr.metadata?.hasExif },
        },
        engineD: {
          id: 'eng-d',
          name: 'Content Provenance Verification',
          code: 'D',
          status: sr.metadata?.c2paPresent ? 'completed' : 'not_analyzed',
          verdict: sr.metadata?.c2paPresent ? 'C2PA Manifest Validated' : 'No Provenance Manifest',
          confidence: sr.metadata?.c2paPresent ? 99 : 0,
          summary: 'Cryptographic C2PA JUMBF container assertion verification.',
          details: [`Issuer: ${sr.metadata?.c2paManifest?.issuer || 'N/A'}`],
          metrics: { 'C2PA Valid': !!sr.metadata?.c2paPresent },
        },
        engineE: {
          id: 'eng-e',
          name: 'Manipulation & Region Analysis',
          code: 'E',
          status: 'completed',
          verdict: (sr.regions?.length || 0) > 0 ? `${sr.regions?.length} Inconsistent Zones` : 'Uniform Sensor Noise',
          confidence: 84,
          summary: 'Error Level Analysis (ELA) and PRNU sensor noise residual maps.',
          details: [`Anomalies detected: ${sr.regions?.length || 0}`],
          metrics: { 'ELA Discrepancy': (sr.regions?.length || 0) > 0 ? 'Detected' : 'Uniform' },
        },
      },
      supportingEvidence: sr.supportingEvidence || [],
      conflictingEvidence: sr.conflictingEvidence || [],
      unavailableChecks: sr.unavailableChecks || [],
      modelLimitations: sr.modelLimitations || [],
      suggestedNextSteps: sr.suggestedNextSteps || [],
      processingDurationMs: 1420 + idx * 250,
    };
  });
}

export function loadInvestigations(): ForensicResult[] {
  if (typeof window === 'undefined') return getInitialInvestigations();
  try {
    const item = localStorage.getItem(STORAGE_KEY);
    if (!item) {
      const initial = getInitialInvestigations();
      saveInvestigations(initial);
      return initial;
    }
    return JSON.parse(item);
  } catch (e) {
    console.error('Failed to load investigations from localStorage', e);
    return getInitialInvestigations();
  }
}

export function saveInvestigations(investigations: ForensicResult[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(investigations));
  } catch (e) {
    console.error('Failed to save investigations to localStorage', e);
  }
}

export function addInvestigation(result: ForensicResult): void {
  const current = loadInvestigations();
  // Filter out any duplicate ID
  const filtered = current.filter(item => item.id !== result.id);
  const updated = [result, ...filtered];
  saveInvestigations(updated);
}

export function deleteInvestigation(id: string): void {
  const current = loadInvestigations();
  const updated = current.filter(item => item.id !== id);
  saveInvestigations(updated);
}

export function getInvestigationById(id: string): ForensicResult | null {
  const items = loadInvestigations();
  return items.find(item => item.id === id) || null;
}

export function computeUserStats(investigations: ForensicResult[]): UserStats {
  const total = investigations.length;
  let ai = 0;
  let authentic = 0;
  let manipulated = 0;
  let inconclusive = 0;
  let bytes = 0;

  investigations.forEach(inv => {
    if (inv.overallAssessment === 'LIKELY_AI_GENERATED') ai++;
    else if (inv.overallAssessment === 'LIKELY_AUTHENTIC') authentic++;
    else if (inv.overallAssessment === 'POSSIBLY_MANIPULATED' || inv.overallAssessment === 'AI_EDITED') manipulated++;
    else inconclusive++;

    bytes += inv.metadata?.filesize || 1024 * 1024;
  });

  return {
    totalInvestigations: total,
    aiGeneratedCount: ai,
    authenticCount: authentic,
    manipulatedCount: manipulated,
    inconclusiveCount: inconclusive,
    storageUsedBytes: bytes,
    apiCallsThisMonth: 142 + total * 3,
  };
}
