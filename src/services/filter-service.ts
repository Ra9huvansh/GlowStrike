import { getPresetById, type PresetId } from "@/lib/presets";
import { defaultFilters, type FilterState } from "@/contexts/filter-context";

interface ApplyLookInput {
  presetId?: PresetId;
  adjustments?: Partial<Omit<FilterState, "imageDataUrl" | "activePresetId">>;
}

interface ApplyLookOutput {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  warmth: number;
  sharpness: number;
  highlights: number;
  shadows: number;
  vignette: number;
  grain: number;
  hueShift: number;
  appliedPresetId: string | null;
}

export async function applyLook(
  input: ApplyLookInput
): Promise<ApplyLookOutput> {
  let base: Partial<FilterState> = {};

  if (input.presetId) {
    const preset = getPresetById(input.presetId);
    if (preset) {
      base = { ...preset.values };
    }
  }

  const merged = {
    ...defaultFilters,
    ...base,
    ...input.adjustments,
  };

  return {
    brightness: merged.brightness,
    contrast: merged.contrast,
    saturation: merged.saturation,
    blur: merged.blur,
    warmth: merged.warmth,
    sharpness: merged.sharpness,
    highlights: merged.highlights,
    shadows: merged.shadows,
    vignette: merged.vignette,
    grain: merged.grain,
    hueShift: merged.hueShift,
    appliedPresetId: input.presetId || null,
  };
}
