import { z } from "zod";
import type { FilterState } from "@/contexts/filter-context";

export const presetIds = [
  "golden-hour",
  "soft-glow",
  "rose-tint",
  "y2k",
  "vintage-film",
  "ice-queen",
  "sunset-vibes",
  "midnight-glam",
] as const;

export const presetIdSchema = z.enum(presetIds);
export type PresetId = z.infer<typeof presetIdSchema>;

export interface Preset {
  id: PresetId;
  name: string;
  emoji: string;
  description: string;
  values: Partial<FilterState>;
}

export const presets: Preset[] = [
  {
    id: "golden-hour",
    name: "Golden Hour",
    emoji: "\u{1F31E}",
    description: "Warm, golden sunlight glow",
    values: {
      brightness: 110,
      contrast: 105,
      saturation: 120,
      warmth: 40,
      highlights: 20,
      shadows: -10,
      vignette: 15,
    },
  },
  {
    id: "soft-glow",
    name: "Soft Glow",
    emoji: "\u2728",
    description: "Dreamy soft-focus radiance",
    values: {
      brightness: 108,
      contrast: 90,
      saturation: 95,
      blur: 1,
      highlights: 30,
      warmth: 10,
    },
  },
  {
    id: "rose-tint",
    name: "Rose Tint",
    emoji: "\u{1F339}",
    description: "Romantic pink undertones",
    values: {
      brightness: 105,
      contrast: 100,
      saturation: 115,
      hueShift: -15,
      warmth: 20,
      vignette: 10,
    },
  },
  {
    id: "y2k",
    name: "Y2K",
    emoji: "\u{1F4F1}",
    description: "Hyper-saturated retro pop",
    values: {
      brightness: 112,
      contrast: 115,
      saturation: 140,
      sharpness: 30,
      hueShift: 10,
    },
  },
  {
    id: "vintage-film",
    name: "Vintage Film",
    emoji: "\u{1F3AC}",
    description: "Faded analog film look",
    values: {
      brightness: 95,
      contrast: 110,
      saturation: 75,
      warmth: 25,
      grain: 40,
      vignette: 30,
      shadows: 15,
    },
  },
  {
    id: "ice-queen",
    name: "Ice Queen",
    emoji: "\u2744\uFE0F",
    description: "Cool, icy blue tones",
    values: {
      brightness: 105,
      contrast: 108,
      saturation: 90,
      warmth: -30,
      hueShift: 20,
      highlights: 25,
    },
  },
  {
    id: "sunset-vibes",
    name: "Sunset Vibes",
    emoji: "\u{1F305}",
    description: "Rich orange and purple tones",
    values: {
      brightness: 102,
      contrast: 112,
      saturation: 130,
      warmth: 50,
      hueShift: -10,
      vignette: 20,
      shadows: -15,
    },
  },
  {
    id: "midnight-glam",
    name: "Midnight Glam",
    emoji: "\u{1F303}",
    description: "Dark, moody, high contrast",
    values: {
      brightness: 85,
      contrast: 130,
      saturation: 110,
      shadows: 25,
      vignette: 40,
      highlights: -10,
      grain: 15,
    },
  },
];

export function getPresetById(id: PresetId): Preset | undefined {
  return presets.find((p) => p.id === id);
}
