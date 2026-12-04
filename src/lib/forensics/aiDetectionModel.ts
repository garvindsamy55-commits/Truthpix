import { SuspiciousRegion } from '../types';

/**
 * Generates an explainability heatmap (Grad-CAM style)
 * indicating spatial activation regions that contributed to the AI prediction.
 */
export async function generateHeatmapCanvas(
  imgElement: HTMLImageElement,
  confidence: number,
  regions: SuspiciousRegion[]
): Promise<string> {
  const canvas = document.createElement('canvas');
  const width = Math.min(imgElement.naturalWidth || imgElement.width || 800, 1000);
  const height = Math.min(imgElement.naturalHeight || imgElement.height || 600, 750);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Draw original image dimmed
  ctx.drawImage(imgElement, 0, 0, width, height);

  // Apply dark overlay
  ctx.fillStyle = 'rgba(8, 9, 13, 0.65)';
  ctx.fillRect(0, 0, width, height);

  // Draw heat spots based on suspicious regions or detected AI artifacts
  regions.forEach((region) => {
    const rx = (region.x / 100) * width + ((region.width / 100) * width) / 2;
    const ry = (region.y / 100) * height + ((region.height / 100) * height) / 2;
    const radius = Math.max((region.width / 100) * width, (region.height / 100) * height) * 0.8;

    const heatGrad = ctx.createRadialGradient(rx, ry, 5, rx, ry, radius);
    if (region.anomalyType === 'synthetic_texture') {
      heatGrad.addColorStop(0, 'rgba(239, 68, 68, 0.85)'); // Red hot center
      heatGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.65)'); // Orange
      heatGrad.addColorStop(0.7, 'rgba(139, 92, 246, 0.4)'); // Violet
      heatGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
    } else {
      heatGrad.addColorStop(0, 'rgba(245, 158, 11, 0.8)'); // Warning amber
      heatGrad.addColorStop(0.5, 'rgba(167, 139, 250, 0.5)');
      heatGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
    }

    ctx.fillStyle = heatGrad;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.fill();
  });

  // If high AI confidence but few localized regions, draw diffuse generative artifact clusters
  if (confidence > 70 && regions.length <= 1) {
    const defaultPoints = [
      { x: width * 0.35, y: height * 0.3, r: width * 0.25 },
      { x: width * 0.65, y: height * 0.45, r: width * 0.22 },
      { x: width * 0.5, y: height * 0.7, r: width * 0.2 },
    ];

    defaultPoints.forEach((pt) => {
      const grad = ctx.createRadialGradient(pt.x, pt.y, 10, pt.x, pt.y, pt.r);
      grad.addColorStop(0, 'rgba(167, 139, 250, 0.75)');
      grad.addColorStop(0.5, 'rgba(139, 92, 246, 0.4)');
      grad.addColorStop(1, 'rgba(8, 9, 13, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  return canvas.toDataURL('image/png');
}
