# TRUTHPIX AI
> **"See Beyond the Pixels."**
> Advanced AI Image Authenticity & Digital Forensics Platform

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-VERCEL-00E5B8?style=for-the-badge&logo=vercel&logoColor=white)](https://truthpix-ai-kzxd.vercel.app/)
![Next.js](https://img.shields.io/badge/NEXT.JS-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-5-8B5CF6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TAILWIND_CSS-V3-00E5B8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/FRAMER_MOTION-ANIMATED-8B5CF6?style=for-the-badge&logo=framer&logoColor=white)

TRUTHPIX AI is an advanced, production-quality digital image intelligence platform that investigates whether an image is a genuine photograph, AI-generated, AI-edited, manipulated (spliced/in-painted), or inconclusive due to insufficient evidence.

The platform is designed with a dark cinematic visual design system inspired by modern cybersecurity and intelligence dashboards (Palantir, Linear, Stripe, Vercel). Crucially, TRUTHPIX AI communicates forensic uncertainty and distinguishes between probabilistic model predictions, physical sensor footprints, and certified cryptographic provenance.

---

## Key Capabilities & Forensic Engines

TRUTHPIX AI employs a five-engine multi-spectral architecture:

1. **Engine A: AI Detection Engine (Neural & Latent)**
   - Vision Transformer (ViT-B/16) and deep CNN spatial anomaly heuristics.
   - Evaluates latent generative noise distributions, patch activation variance, and Grad-CAM spatial heatmaps.

2. **Engine B: Frequency-Domain Analysis (2D FFT)**
   - Computes 2D Discrete Fast Fourier Transforms.
   - Detects periodic grid spikes and spectral anomalies produced by generative transposed convolutions and latent diffusion upscalers.
   - Natural photos follow $1/f^\alpha$ power-law continuous decay curves.

3. **Engine C: Metadata & EXIF Inspection**
   - TIFF, IPTC, and XMP container payload extraction.
   - Audits camera hardware bodies (Canon, Leica, Sony, Nikon, Apple), lenses, exposure times, and software headers.
   - Strict forensic rule: Never infers tampering solely from missing metadata, as consumer web platforms routinely strip EXIF headers.

4. **Engine D: Content Provenance Verification (C2PA / CAI)**
   - Inspects JUMBF boxes for cryptographically signed Coalition for Content Provenance and Authenticity (C2PA) manifests.
   - Validates public key certificates from hardware roots of trust (e.g. Leica Content Credentials) and certified software editors.

5. **Engine E: Manipulation & Region Analysis (ELA & PRNU)**
   - **Error Level Analysis (ELA):** Analyzes differences in JPEG 8x8 DCT recompression error levels to expose spliced subjects or in-painted regions.
   - **Photo-Response Non-Uniformity (PRNU):** Extracts high-pass sensor noise residuals using Laplacian spatial filters to verify physical silicon sensor noise continuity across the frame.

---

## Global Application Structure

| Route | Description |
|---|---|
| `/` | Premium landing page with interactive forensic HUD scanner, trust strip, 5 feature cards, 4-step workflow, technology pipeline visualizer, and privacy commitments. |
| `/analyze` | Core investigation workspace with drag-and-drop uploader, pre-calibrated sample presets, 7-stage progress animation, interactive 5-tab viewer (Original, Heatmap, Noise, FFT, Suspicious Regions), comparison slider, and 5 evidence modules. |
| `/dashboard` | User intelligence dashboard with session metrics, assessment distribution charts, activity trends, and searchable investigation history. |
| `/history` | Searchable historical archives with grid/list views, outcome filtering, sorting, deletion, and JSON export. |
| `/report/[id]` | Detailed forensic dossier with cryptographic SHA-256 seal, verification badge, multi-spectral image matrix, diagnostic tables, and printable layout. |
| `/api` | Developer platform with interactive documentation, schema definitions, rate limits, and code snippets in cURL, Python, and TypeScript. |
| `/pricing` | Tiered subscription models: Community ($0), Forensic Professional ($89/mo), and Enterprise Intelligence. |
| `/about` | Deep dive into forensic science, why 100% certainty is a myth, C2PA standards, and ethical considerations. |
| `/settings` | Workspace privacy controls, data retention policies (1h to 30d), and local browser-only processing toggles. |

---

## Technical Stack

### Frontend & Client Processing
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom dark cinematic theme
- **Icons:** Lucide React
- **Motion & Interactions:** Framer Motion
- **Data Visualizations:** Recharts (AreaChart, PieChart)
- **Client-Side Forensics:** Canvas API, 2D Discrete Fourier Transform, Error Level Analysis (ELA), Laplacian PRNU noise filters, and EXIF/C2PA JUMBF byte scraper.

### Backend & AI Inference (Optional Standalone)
- **Framework:** Python FastAPI (`backend/main.py`)
- **Validation:** Pydantic v2 schemas (`backend/schemas.py`)
- **Signal Processing:** NumPy, SciPy, OpenCV, Pillow (`backend/forensics.py`)
- **Neural Architectures:** Vision Transformer adapter (`backend/models/vit_detector.py`)

---

## Quickstart Setup

### Frontend Development Server

```bash
# 1. Install dependencies
npm install

# 2. Launch Next.js dev server
npm run dev

# Open http://localhost:3000 in your browser
```

### Production Build

```bash
npm run build
npm start
```

### Python FastAPI Backend (Optional)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
# Running at http://localhost:8000 (Swagger docs at http://localhost:8000/docs)
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Base URL of the web application. |
| `NEXT_PUBLIC_API_URL` | `/api` | REST API endpoint prefix. |
| `TRUTHPIX_API_KEY` | `tpx_live_...` | API key for external developer access. |

---

## Ethical & Forensic Notice

TRUTHPIX AI is built on probabilistic and evidentiary principles. No automated image detection system can establish absolute binary authenticity with 100% certainty. All assessments must be considered in conjunction with verified provenance, chain of custody, and human investigative context.
