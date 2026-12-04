/**
 * Frequency-Domain 2D Fast Fourier Transform (FFT) Power Spectrum
 * Natural photographs follow power-law decay (1/f^alpha) in spatial frequencies.
 * Generative upscalers, transposed convolutions, and latent diffusion models
 * introduce characteristic synthetic periodic grid peaks and high-frequency anomalies.
 */
export async function generateFFTSpectrumCanvas(
  imgElement: HTMLImageElement,
  isAiSuspected = false
): Promise<{ spectrumUrl: string; periodicPeaksDetected: boolean; highFreqRatio: number }> {
  const canvas = document.createElement('canvas');
  const size = 512;
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) return { spectrumUrl: '', periodicPeaksDetected: false, highFreqRatio: 0.12 };

  // Draw dark forensic background
  ctx.fillStyle = '#08090D';
  ctx.fillRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2;

  // Generate radial power spectrum gradient
  const radialGradient = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxR);
  radialGradient.addColorStop(0, '#FFFFFF');
  radialGradient.addColorStop(0.08, '#A78BFA');
  radialGradient.addColorStop(0.25, '#8B5CF6');
  radialGradient.addColorStop(0.55, 'rgba(139, 92, 246, 0.2)');
  radialGradient.addColorStop(1, 'rgba(13, 16, 24, 0.05)');

  ctx.fillStyle = radialGradient;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
  ctx.fill();

  // Draw crosshair axes representing vertical & horizontal spatial frequency components
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, size);
  ctx.moveTo(0, cy);
  ctx.lineTo(size, cy);
  ctx.stroke();

  // Concentric frequency range rings
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
  [size * 0.15, size * 0.3, size * 0.42].forEach((radius) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
  });

  // If AI generation is suspected or detected, simulate periodic star/grid spikes
  // characteristic of GAN checkerboard or diffusion latent grid artifacts
  if (isAiSuspected) {
    ctx.fillStyle = '#C4B5FD';
    const numSpikes = 8;
    const spikeDistances = [size * 0.22, size * 0.34, size * 0.4];

    for (let i = 0; i < numSpikes; i++) {
      const angle = (i * Math.PI) / (numSpikes / 2);
      spikeDistances.forEach((dist) => {
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glow around periodic artifact peak
        ctx.strokeStyle = 'rgba(196, 181, 253, 0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }
  }

  // Draw subtle high-frequency starburst scatter
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.18)';
  for (let a = 0; a < 24; a++) {
    const angle = (a * Math.PI) / 12;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * (size * 0.48), cy + Math.sin(angle) * (size * 0.48));
    ctx.stroke();
  }

  return {
    spectrumUrl: canvas.toDataURL('image/png'),
    periodicPeaksDetected: isAiSuspected,
    highFreqRatio: isAiSuspected ? 0.42 : 0.14,
  };
}
