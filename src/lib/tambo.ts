/**
 * @file tambo.ts
 * @description Central configuration file for Tambo components and tools
 */

import {
  PresetCarousel,
  presetCarouselSchema,
} from "@/components/editor/preset-carousel";
import {
  AdvancedFiltersPanel,
  advancedFiltersSchema,
} from "@/components/editor/advanced-filters-panel";
import { applyLook } from "@/services/filter-service";
import { presetIdSchema } from "@/lib/presets";
import type { TamboComponent } from "@tambo-ai/react";
import { TamboTool } from "@tambo-ai/react";
import { z } from "zod";

export const tools: TamboTool[] = [
  {
    name: "applyLook",
    description:
      "Apply a filter look to the image. Can apply a named preset, custom adjustments, or both combined. Use when the user describes a mood, vibe, or specific filter adjustments they want.",
    tool: applyLook,
    inputSchema: z.object({
      presetId: presetIdSchema
        .optional()
        .describe(
          "Optional preset ID to use as base: golden-hour, soft-glow, rose-tint, y2k, vintage-film, ice-queen, sunset-vibes, midnight-glam"
        ),
      adjustments: z
        .object({
          brightness: z.number().min(0).max(200).optional(),
          contrast: z.number().min(0).max(200).optional(),
          saturation: z.number().min(0).max(200).optional(),
          blur: z.number().min(0).max(20).optional(),
          warmth: z.number().min(-50).max(50).optional(),
          sharpness: z.number().min(0).max(100).optional(),
          highlights: z.number().min(-50).max(50).optional(),
          shadows: z.number().min(-50).max(50).optional(),
          vignette: z.number().min(0).max(100).optional(),
          grain: z.number().min(0).max(100).optional(),
          hueShift: z.number().min(-180).max(180).optional(),
        })
        .optional()
        .describe("Optional fine-tune adjustments on top of preset"),
    }),
    outputSchema: z.object({
      brightness: z.number(),
      contrast: z.number(),
      saturation: z.number(),
      blur: z.number(),
      warmth: z.number(),
      sharpness: z.number(),
      highlights: z.number(),
      shadows: z.number(),
      vignette: z.number(),
      grain: z.number(),
      hueShift: z.number(),
      appliedPresetId: z.string().nullable(),
    }),
  },
];

export const components: TamboComponent[] = [
  {
    name: "PresetCarousel",
    description:
      "A horizontal carousel of filter presets. Set activePresetId to apply a preset, or null to clear. Use when the user wants to try a preset or you want to suggest one.",
    component: PresetCarousel,
    propsSchema: presetCarouselSchema,
  },
  {
    name: "AdvancedFilters",
    description:
      "Advanced image filter panel with 11 adjustable properties: brightness, contrast, saturation, blur, warmth, sharpness, highlights, shadows, vignette, grain, hueShift. Use when the user asks to adjust, beautify, enhance, or modify image filters. Provide values within the specified ranges.",
    component: AdvancedFiltersPanel,
    propsSchema: advancedFiltersSchema,
  },
];
