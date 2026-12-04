'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Terminal, Copy, Check, Code, Shield, Key, ArrowRight } from 'lucide-react';

export default function ApiDocsPage() {
  const [activeLang, setActiveLang] = useState<'curl' | 'python' | 'node'>('curl');
  const [copiedKey, setCopiedKey] = useState(false);
  const [apiKey] = useState('tpx_live_89f02c4b8192a7e4e901f4c7d032');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const codeSnippets = {
    curl: `curl -X POST https://api.truthpix.ai/v1/analyze \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: multipart/form-data" \\
  -F "file=@suspect_image.jpg" \\
  -F "engines=vit_anomaly,fft_spectrum,prnu_noise,c2pa"`,
    python: `import requests

url = "https://api.truthpix.ai/v1/analyze"
headers = {"Authorization": "Bearer ${apiKey}"}
files = {"file": open("suspect_image.jpg", "rb")}
data = {"engines": "vit_anomaly,fft_spectrum,prnu_noise,c2pa"}

response = requests.post(url, headers=headers, files=files, data=data)
dossier = response.json()

print(f"Assessment: {dossier['overall_assessment']}")
print(f"Confidence: {dossier['calibrated_confidence']}%")
print(f"SHA-256: {dossier['metadata']['sha256']}")`,
    node: `import { TruthPixClient } from '@truthpix/sdk';
import fs from 'fs';

const client = new TruthPixClient({
  apiKey: '${apiKey}',
});

async function runInvestigation() {
  const fileStream = fs.createReadStream('./suspect_image.jpg');
  const result = await client.investigate({
    file: fileStream,
    includeHeatmap: true,
  });

  console.log('Outcome:', result.overallAssessment);
  console.log('Confidence:', result.overallConfidence);
}

runInvestigation();`,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-xs font-mono text-accent-highlight">
          <Terminal className="w-3.5 h-3.5" />
          DEVELOPER PLATFORM // REST & SDK
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          Forensic Intelligence API
        </h1>
        <p className="text-sm text-foreground-secondary leading-relaxed">
          Integrate TRUTHPIX AI multi-engine image authenticity analysis directly into your newsroom CMS, content moderation queue, digital asset manager, or intelligence ingestion pipelines.
        </p>
      </div>

      {/* API Key HUD Generator */}
      <Card className="p-6 border-accent/40 bg-background-card/90" glow>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-foreground-secondary uppercase tracking-wider block">
              Sandbox Live Secret Key
            </span>
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-accent" />
              <code className="text-xs sm:text-sm font-mono text-accent-highlight font-bold">
                {apiKey}
              </code>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(apiKey)}
            className="text-xs font-mono gap-1.5"
          >
            {copiedKey ? <Check className="w-3.5 h-3.5 text-status-success" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey ? 'Key Copied' : 'Copy API Key'}
          </Button>
        </div>
      </Card>

      {/* Code Sandbox Request Inspector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">
            POST /v1/analyze — Multipart Asset Ingestion
          </h2>
          <div className="flex items-center bg-background-elevated rounded-lg p-0.5 border border-border text-xs font-mono">
            {(['curl', 'python', 'node'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-3 py-1 rounded transition-colors uppercase ${
                  activeLang === lang ? 'bg-accent text-white font-semibold' : 'text-foreground-secondary hover:text-foreground'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-[#0a0c13] p-5 font-mono text-xs overflow-x-auto relative">
          <pre className="text-foreground-secondary leading-relaxed">
            <code>{codeSnippets[activeLang]}</code>
          </pre>
          <button
            onClick={() => copyToClipboard(codeSnippets[activeLang])}
            className="absolute top-4 right-4 p-2 rounded bg-background-elevated border border-border text-foreground-secondary hover:text-foreground"
            title="Copy snippet"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Response Schema Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-foreground">
          JSON Response Schema
        </h3>
        <div className="rounded-xl border border-border bg-background-card p-5 font-mono text-xs text-foreground-secondary overflow-x-auto">
          <pre>{`{
  "id": "TPX-79A1-BC02",
  "status": "completed",
  "overall_assessment": "LIKELY_AI_GENERATED", // "LIKELY_AUTHENTIC" | "POSSIBLY_MANIPULATED" | "INCONCLUSIVE"
  "calibrated_confidence": 89.4,
  "confidence_interval": [85.6, 93.2],
  "metadata": {
    "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "dimensions": { "width": 1456, "height": 2048 },
    "has_exif": false,
    "c2pa_present": false
  },
  "engines": {
    "vit_anomaly": { "verdict": "Synthetic Generative Patterns", "score": 0.91 },
    "frequency_fft": { "periodic_grid_spikes": true, "spectral_slope": 1.42 },
    "prnu_noise": { "sensor_variance_db": 6.8, "status": "synthetic_smoothness" }
  },
  "regions": [
    { "x": 32, "y": 28, "width": 36, "height": 38, "label": "Synthetic Texture Smoothing", "confidence": 93 }
  ]
}`}</pre>
        </div>
      </div>

      {/* Rate Limits & SLA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-5 space-y-2">
          <span className="text-[10px] font-mono text-accent uppercase font-bold">Standard Tier</span>
          <h4 className="text-base font-semibold text-foreground">60 Requests / min</h4>
          <p className="text-xs text-foreground-secondary">
            Suitable for exploratory testing, ad-hoc editor queries, and staging integrations.
          </p>
        </Card>
        <Card className="p-5 space-y-2">
          <span className="text-[10px] font-mono text-status-success uppercase font-bold">Enterprise Dedicated</span>
          <h4 className="text-base font-semibold text-foreground">1,200 Requests / min</h4>
          <p className="text-xs text-foreground-secondary">
            Dedicated GPU worker nodes with sub-800ms inference SLAs for high-volume news desks.
          </p>
        </Card>
        <Card className="p-5 space-y-2">
          <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">Webhook Subscriptions</span>
          <h4 className="text-base font-semibold text-foreground">Async Processing</h4>
          <p className="text-xs text-foreground-secondary">
            Batch asset verification via webhooks for heavy 100MB+ multi-gigapixel collections.
          </p>
        </Card>
      </div>
    </div>
  );
}
