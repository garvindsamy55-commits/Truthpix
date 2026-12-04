export type AssessmentOutcome =
  | 'LIKELY_AUTHENTIC'
  | 'LIKELY_AI_GENERATED'
  | 'POSSIBLY_MANIPULATED'
  | 'AI_EDITED'
  | 'INCONCLUSIVE';

export type EngineStatus = 'completed' | 'analyzing' | 'warning' | 'not_analyzed' | 'error';

export interface ModuleEvidence {
  id: string;
  name: string;
  code: 'A' | 'B' | 'C' | 'D' | 'E';
  status: EngineStatus;
  verdict: string;
  confidence: number; // 0-100
  summary: string;
  details: string[];
  metrics: Record<string, string | number | boolean>;
  limitations?: string;
}

export interface SuspiciousRegion {
  id: string;
  x: number; // percentage 0-100
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  anomalyType: 'noise_discrepancy' | 'edge_blur' | 'frequency_peak' | 'clone_artifact' | 'synthetic_texture';
  description: string;
}

export interface MetadataRecord {
  filename: string;
  filesize: number;
  formattedSize: string;
  mimeType: string;
  dimensions: { width: number; height: number };
  aspectRatio: string;
  sha256: string;
  hasExif: boolean;
  cameraMake?: string;
  cameraModel?: string;
  lensModel?: string;
  software?: string;
  dateTimeOriginal?: string;
  exposureTime?: string;
  fNumber?: string;
  iso?: number;
  focalLength?: string;
  gpsCoordinates?: { latitude: number; longitude: number };
  c2paPresent: boolean;
  c2paManifest?: {
    issuer?: string;
    signingTime?: string;
    validationStatus?: 'verified' | 'unverified' | 'tampered' | 'none';
    claimGenerator?: string;
    assertions?: string[];
  };
}

export interface ForensicResult {
  id: string;
  timestamp: string;
  filename: string;
  originalImageUrl: string;
  heatmapImageUrl?: string;
  noiseAnalysisUrl?: string;
  frequencySpectrumUrl?: string;
  suspiciousRegionsUrl?: string;
  regions: SuspiciousRegion[];
  metadata: MetadataRecord;
  overallAssessment: AssessmentOutcome;
  overallConfidence: number; // 0-100
  isCalibrated: boolean;
  demoMode: boolean;
  evidenceBreakdown: {
    engineA: ModuleEvidence; // AI Detection
    engineB: ModuleEvidence; // Frequency-Domain
    engineC: ModuleEvidence; // Metadata / EXIF
    engineD: ModuleEvidence; // Provenance / C2PA
    engineE: ModuleEvidence; // Manipulation / Regions
  };
  supportingEvidence: string[];
  conflictingEvidence: string[];
  unavailableChecks: string[];
  modelLimitations: string[];
  suggestedNextSteps: string[];
  processingDurationMs: number;
}

export interface UserStats {
  totalInvestigations: number;
  aiGeneratedCount: number;
  authenticCount: number;
  manipulatedCount: number;
  inconclusiveCount: number;
  storageUsedBytes: number;
  apiCallsThisMonth: number;
}
