import type { FilterState } from "@/contexts/filter-context";
import { buildFullCssFilter } from "./filter-utils";

export async function downloadFilteredImage(state: FilterState): Promise<void> {
  if (!state.imageDataUrl) return;

  const img = new Image();
  img.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = state.imageDataUrl!;
  });

  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Apply CSS filter
  ctx.filter = buildFullCssFilter(state);
  ctx.drawImage(img, 0, 0);

  // Reset filter for overlays
  ctx.filter = "none";

  // Vignette overlay
  if (state.vignette > 0) {
    const intensity = state.vignette / 100;
    const gradient = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      canvas.width * 0.3,
      canvas.width / 2,
      canvas.height / 2,
      canvas.width * 0.7
    );
    gradient.addColorStop(0, "transparent");
    gradient.addColorStop(1, `rgba(0,0,0,${intensity * 0.7})`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Grain overlay (simplified for canvas)
  if (state.grain > 0) {
    const grainIntensity = state.grain / 200;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = imageData;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 255 * grainIntensity;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imageData, 0, 0);
  }

  // Download
  const link = document.createElement("a");
  link.download = `glowup-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
