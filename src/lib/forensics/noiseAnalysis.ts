/**
 * Noise Analysis / PRNU (Photo Response Non-Uniformity) Residual Extraction
 * Digital camera sensors exhibit a unique high-frequency noise fingerprint (PRNU).
 * AI generation models (Diffusion / GANs) produce synthetically smooth or uniform high-frequency noise,
 * while spliced photos have discontinuous noise boundaries.
 */
export async function generateNoiseResidualCanvas(
  imgElement: HTMLImageElement
): Promise<{ noiseDataUrl: string; noiseVariance: number }> {
  const canvas = document.createElement('canvas');
  const width = Math.min(imgElement.naturalWidth || imgElement.width || 800, 1000);
  const height = Math.min(imgElement.naturalHeight || imgElement.height || 600, 750);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { noiseDataUrl: '', noiseVariance: 0 };

  ctx.drawImage(imgElement, 0, 0, width, height);
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  // Convert to grayscale matrix
  const gray = new Float32Array(width * height);
  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    gray[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  }

  // Apply 3x3 Laplacian high-pass filter: [0, 1, 0; 1, -4, 1; 0, 1, 0]
  const outImgData = ctx.createImageData(width, height);
  const out = outImgData.data;
  let totalVariance = 0;
  let pixelCount = 0;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      const laplacian =
        gray[idx - width] +
        gray[idx - 1] -
        4 * gray[idx] +
        gray[idx + 1] +
        gray[idx + width];

      const absLap = Math.abs(laplacian);
      totalVariance += absLap;
      pixelCount++;

      // Map residual high-frequency noise to visual display
      const val = Math.min(255, absLap * 4.5);
      const pixelIdx = (y * width + x) * 4;

      // Forensic blue-cyan monochrome style
      out[pixelIdx] = val * 0.3; // R
      out[pixelIdx + 1] = val * 0.8; // G
      out[pixelIdx + 2] = val; // B
      out[pixelIdx + 3] = 255;
    }
  }

  ctx.putImageData(outImgData, 0, 0);
  const avgVariance = pixelCount > 0 ? totalVariance / pixelCount : 0;

  return {
    noiseDataUrl: canvas.toDataURL('image/png'),
    noiseVariance: parseFloat(avgVariance.toFixed(2)),
  };
}
