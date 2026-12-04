import { ForensicResult } from '../types';

export interface SampleInvestigationPreset {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnailUrl: string;
  sampleResult: Partial<ForensicResult>;
}

export const SAMPLE_PRESETS: SampleInvestigationPreset[] = [
  {
    id: 'sample-midjourney-v6',
    name: 'Synthetic Cybernetic Portrait',
    category: 'AI-Generated',
    description: 'Generated via Midjourney v6 with prompt "cinematic portrait, hyperrealistic lighting". Demonstrates frequency grid spikes and loss of high-frequency sensor noise.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    sampleResult: {
      overallAssessment: 'LIKELY_AI_GENERATED',
      overallConfidence: 89,
      isCalibrated: true,
      demoMode: true,
      metadata: {
        filename: 'mj_v6_cyber_portrait.png',
        filesize: 3410290,
        formattedSize: '3.25 MB',
        mimeType: 'image/png',
        dimensions: { width: 1456, height: 2048 },
        aspectRatio: '7:10',
        sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        hasExif: false,
        software: 'Midjourney v6.0 AI Engine',
        c2paPresent: false,
      },
      regions: [
        {
          id: 'reg-1',
          x: 32,
          y: 28,
          width: 36,
          height: 38,
          label: 'Synthetic Skin Texture',
          confidence: 93,
          anomalyType: 'synthetic_texture',
          description: 'Absence of natural micro-pore skin texture; characteristic diffusion denoising smoothness.',
        },
        {
          id: 'reg-2',
          x: 48,
          y: 65,
          width: 25,
          height: 20,
          label: 'Periodic Frequency Anomaly',
          confidence: 84,
          anomalyType: 'frequency_peak',
          description: 'Checkerboard artifacting from transposed convolution upsampling.',
        },
      ],
      supportingEvidence: [
        'Convolutional and Vision Transformer models identified high-density synthetic noise signatures (93% confidence).',
        'Spatial 2D Fourier spectrum exhibits periodic energy peaks inconsistent with optical lenses.',
        'Total absence of camera sensor PRNU (Photo-Response Non-Uniformity) noise in flat illumination zones.',
        'File container lacks camera hardware metadata and standard Bayer filter demosaicing flags.',
      ],
      conflictingEvidence: [
        'Edge sharpness gradients resemble optical aperture f/1.8 depth-of-field simulation.',
      ],
      unavailableChecks: [
        'Cryptographic C2PA provenance manifest not present in media container.',
        'Satellite location verification unavailable due to missing geolocation coordinates.',
      ],
      modelLimitations: [
        'Model calibrated against Midjourney, SDXL, and DALL-E 3 distributions. May have reduced sensitivity to emerging closed models.',
        'High compression levels can occasionally mimic AI smoothing artifacts.',
      ],
      suggestedNextSteps: [
        'Request raw uncompressed camera files (.CR3, .ARW, .DNG) from the original submitter.',
        'Perform reverse image cross-referencing against stock and AI image repository hashes.',
      ],
    },
  },
  {
    id: 'sample-authentic-leica',
    name: 'Urban Architecture Documentary',
    category: 'Authentic Photograph',
    description: 'Captured with a Leica M11 rangefinder camera. Exhibits genuine Bayer filter PRNU sensor noise, authentic EXIF metadata, and natural power-law frequency decay.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    sampleResult: {
      overallAssessment: 'LIKELY_AUTHENTIC',
      overallConfidence: 94,
      isCalibrated: true,
      demoMode: true,
      metadata: {
        filename: 'leica_m11_berlin_arch.jpg',
        filesize: 8941020,
        formattedSize: '8.53 MB',
        mimeType: 'image/jpeg',
        dimensions: { width: 4000, height: 2667 },
        aspectRatio: '3:2',
        sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        hasExif: true,
        cameraMake: 'Leica Camera AG',
        cameraModel: 'Leica M11 (Typ 2416)',
        lensModel: 'Summilux-M 35mm f/1.4 ASPH.',
        dateTimeOriginal: '2024-04-18 14:22:09',
        exposureTime: '1/1000s',
        fNumber: 'f/4.0',
        iso: 64,
        focalLength: '35mm',
        c2paPresent: true,
        c2paManifest: {
          issuer: 'Leica Content Credentials Hardware Engine',
          signingTime: '2024-04-18T14:22:09Z',
          validationStatus: 'verified',
          claimGenerator: 'Leica M11 Firmware 2.1.1 / C2PA 1.3',
          assertions: ['c2pa.actions: captured', 'c2pa.hash.data: verified'],
        },
      },
      regions: [],
      supportingEvidence: [
        'Valid C2PA hardware cryptographic signature verified against Leica Root Authority.',
        'Natural power-law 1/f^alpha frequency decay curve with zero synthetic periodic spikes.',
        'Consistent PRNU sensor noise distribution across highlights, shadows, and midtones.',
        'Standard JPEG DCT quantization tables align with Leica camera firmware profile.',
      ],
      conflictingEvidence: [],
      unavailableChecks: [],
      modelLimitations: [
        'Hardware credentials prove image origin at capture, but cannot guarantee that physical staging or deepfake projections were not photographed in front of the lens.',
      ],
      suggestedNextSteps: [
        'Preserve cryptographic verification manifest bundle for legal chain-of-custody archive.',
      ],
    },
  },
  {
    id: 'sample-manipulated-splice',
    name: 'Spliced Press Conference',
    category: 'Manipulated / Tampered',
    description: 'Authentic background with a digitally inserted subject. Error Level Analysis (ELA) and noise variance reveal sharp boundaries and compression mismatch.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80',
    sampleResult: {
      overallAssessment: 'POSSIBLY_MANIPULATED',
      overallConfidence: 86,
      isCalibrated: true,
      demoMode: true,
      metadata: {
        filename: 'briefing_room_composite.jpg',
        filesize: 2194800,
        formattedSize: '2.09 MB',
        mimeType: 'image/jpeg',
        dimensions: { width: 1920, height: 1280 },
        aspectRatio: '3:2',
        sha256: '7d793037a0760186574b0282f2f435e7b1e5c234c8657053e1491d536f032615',
        hasExif: true,
        cameraMake: 'Nikon Corporation',
        cameraModel: 'NIKON Z9',
        software: 'Adobe Photoshop 25.4 (Macintosh)',
        c2paPresent: false,
      },
      regions: [
        {
          id: 'reg-splice-1',
          x: 44,
          y: 20,
          width: 32,
          height: 60,
          label: 'Compression & ELA Discontinuity',
          confidence: 88,
          anomalyType: 'noise_discrepancy',
          description: 'Subject displays significantly higher JPEG error level compared to ambient background room.',
        },
        {
          id: 'reg-splice-2',
          x: 42,
          y: 75,
          width: 22,
          height: 12,
          label: 'Unnatural Edge Gradient',
          confidence: 79,
          anomalyType: 'edge_blur',
          description: 'Feathered edge blending detected along subject boundary.',
        },
      ],
      supportingEvidence: [
        'Error Level Analysis (ELA) reveals acute discrepancy between background compression history (Q=78) and inserted subject (Q=92).',
        'Photoshop editing signature embedded in XMP metadata without valid provenance assertion.',
        'High-pass noise residual variance drops abruptly along subject outline.',
      ],
      conflictingEvidence: [
        'Nikon EXIF tags present for camera body and focal length.',
      ],
      unavailableChecks: [
        'Original raw camera file not provided for differential sensor noise matching.',
      ],
      modelLimitations: [
        'Local recompression can occasionally result from legitimate editorial cropping or color grading.',
      ],
      suggestedNextSteps: [
        'Inspect raw color balance and shadow directional vectors for lighting inconsistencies.',
        'Contact image publisher for unedited master file.',
      ],
    },
  },
];
