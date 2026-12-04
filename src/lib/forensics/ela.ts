/**
 * Error Level Analysis (ELA)
 * Highlights differences in JPEG compression error levels.
 * Manipulated, spliced, or AI in-painted regions often display
 * significantly different error rates compared to original background.
 */
export async function generateELACanvas(
  imgElement: HTMLImageElement,
  quality = 0.75,
  multiplier = 20
): Promise<string> {
  const canvas = document.createElement('canvas');
  const width = Math.min(imgElement.naturalWidth || imgElement.width || 800, 1200);
  const height = Math.min(imgElement.naturalHeight || imgElement.height || 600, 900);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return '';

  // Draw original image
  ctx.drawImage(imgElement, 0, 0, width, height);
  const originalData = ctx.getImageData(0, 0, width, height);

  // Re-encode image to JPEG at lower quality
  const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);

  // Load compressed image and compute delta difference
  return new Promise((resolve) => {
    const recompressedImg = new Image();
    recompressedImg.crossOrigin = 'anonymous';
    recompressedImg.onload = () => {
      // Clear and draw recompressed image
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(recompressedImg, 0, 0, width, height);
      const recompressedData = ctx.getImageData(0, 0, width, height);

      const outputData = ctx.createImageData(width, height);
      const orig = originalData.data;
      const recomp = recompressedData.data;
      const out = outputData.data;

      for (let i = 0; i < orig.length; i += 4) {
        // Compute absolute difference in each RGB channel scaled by multiplier
        const diffR = Math.min(255, Math.abs(orig[i] - recomp[i]) * multiplier);
        const diffG = Math.min(255, Math.abs(orig[i + 1] - recomp[i + 1]) * multiplier);
        const diffB = Math.min(255, Math.abs(orig[i + 2] - recomp[i + 2]) * multiplier);

        // Enhance error visibility with purple/violet spectral tone
        out[i] = diffR > 40 ? Math.min(255, diffR * 1.4) : diffR * 0.4;
        out[i + 1] = diffG * 0.3; // dampen green
        out[i + 2] = diffB > 40 ? Math.min(255, diffB * 1.8) : diffB * 0.8;
        out[i + 3] = 255;
      }

      ctx.putImageData(outputData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };

    recompressedImg.onerror = () => {
      resolve(canvas.toDataURL('image/png'));
    };

    recompressedImg.src = compressedDataUrl;
  });
}
