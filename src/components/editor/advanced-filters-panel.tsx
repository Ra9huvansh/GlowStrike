"use client";

import { useFilterContext } from "@/contexts/filter-context";
import { NeonSlider } from "@/components/ui/neon-slider";
import { GlowButton } from "@/components/ui/glow-button";
import { withInteractable } from "@tambo-ai/react";
import { useEffect, useRef, useState } from "react";
import { ChevronUp, ChevronDown, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { z } from "zod";

const advancedFiltersSchema = z.object({
  brightness: z.number().min(0).max(200).describe("Brightness 0-200, default 100"),
  contrast: z.number().min(0).max(200).describe("Contrast 0-200, default 100"),
  saturation: z.number().min(0).max(200).describe("Saturation 0-200, default 100"),
  blur: z.number().min(0).max(20).describe("Blur 0-20, default 0"),
  warmth: z.number().min(-50).max(50).describe("Warmth -50 to 50, default 0"),
  sharpness: z.number().min(0).max(100).describe("Sharpness 0-100, default 0"),
  highlights: z.number().min(-50).max(50).describe("Highlights -50 to 50, default 0"),
  shadows: z.number().min(-50).max(50).describe("Shadows -50 to 50, default 0"),
  vignette: z.number().min(0).max(100).describe("Vignette 0-100, default 0"),
  grain: z.number().min(0).max(100).describe("Film grain 0-100, default 0"),
  hueShift: z.number().min(-180).max(180).describe("Hue shift -180 to 180, default 0"),
});

type AdvancedFiltersProps = z.infer<typeof advancedFiltersSchema>;

function AdvancedFiltersBase(props: AdvancedFiltersProps) {
  const [expanded, setExpanded] = useState(false);
  const ctx = useFilterContext();
  const prevPropsRef = useRef<AdvancedFiltersProps>(props);

  // Sync props from Tambo to FilterContext
  useEffect(() => {
    const prev = prevPropsRef.current;
    const changed: Partial<AdvancedFiltersProps> = {};
    const keys = Object.keys(props) as (keyof AdvancedFiltersProps)[];

    for (const key of keys) {
      if (props[key] !== prev[key]) {
        changed[key] = props[key];
      }
    }

    if (Object.keys(changed).length > 0) {
      ctx.setFilters(changed);
      prevPropsRef.current = props;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.brightness, props.contrast, props.saturation, props.blur, props.warmth, props.sharpness, props.highlights, props.shadows, props.vignette, props.grain, props.hueShift]);

  const handleChange = (key: keyof AdvancedFiltersProps, value: number) => {
    ctx.setFilters({ [key]: value });
  };

  const lightSliders = [
    { key: "brightness" as const, label: "Brightness", min: 0, max: 200, color: "cyan" as const },
    { key: "contrast" as const, label: "Contrast", min: 0, max: 200, color: "cyan" as const },
    { key: "highlights" as const, label: "Highlights", min: -50, max: 50, color: "cyan" as const },
    { key: "shadows" as const, label: "Shadows", min: -50, max: 50, color: "cyan" as const },
  ];

  const colorSliders = [
    { key: "saturation" as const, label: "Saturation", min: 0, max: 200, color: "pink" as const },
    { key: "warmth" as const, label: "Warmth", min: -50, max: 50, color: "pink" as const },
    { key: "hueShift" as const, label: "Hue Shift", min: -180, max: 180, color: "pink" as const },
  ];

  const effectSliders = [
    { key: "blur" as const, label: "Blur", min: 0, max: 20, color: "purple" as const },
    { key: "sharpness" as const, label: "Sharpness", min: 0, max: 100, color: "purple" as const },
    { key: "vignette" as const, label: "Vignette", min: 0, max: 100, color: "purple" as const },
    { key: "grain" as const, label: "Film Grain", min: 0, max: 100, color: "purple" as const },
  ];

  return (
    <div className="glass-strong rounded-t-2xl">
      {/* Toggle bar */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <span className="text-sm font-medium text-white/70">
          Advanced Filters
        </span>
        <div className="flex items-center gap-2">
          <GlowButton
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              ctx.resetFilters();
            }}
          >
            <RotateCcw className="w-3 h-3" />
          </GlowButton>
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-white/50" />
          ) : (
            <ChevronUp className="w-4 h-4 text-white/50" />
          )}
        </div>
      </button>

      {/* Expanded panel */}
      <div
        className={cn(
          "overflow-y-auto transition-all duration-300 ease-out",
          expanded ? "max-h-[55vh] opacity-100 px-4 pb-4" : "max-h-0 opacity-0"
        )}
      >
        {/* Light */}
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-neon-cyan/70 uppercase tracking-wider mb-2">
            Light
          </h3>
          <div className="space-y-2">
            {lightSliders.map((s) => (
              <NeonSlider
                key={s.key}
                label={s.label}
                value={ctx[s.key]}
                min={s.min}
                max={s.max}
                color={s.color}
                onChange={(v) => handleChange(s.key, v)}
              />
            ))}
          </div>
        </div>

        {/* Color */}
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-neon-pink/70 uppercase tracking-wider mb-2">
            Color
          </h3>
          <div className="space-y-2">
            {colorSliders.map((s) => (
              <NeonSlider
                key={s.key}
                label={s.label}
                value={ctx[s.key]}
                min={s.min}
                max={s.max}
                color={s.color}
                onChange={(v) => handleChange(s.key, v)}
              />
            ))}
          </div>
        </div>

        {/* Effects */}
        <div>
          <h3 className="text-xs font-semibold text-neon-purple/70 uppercase tracking-wider mb-2">
            Effects
          </h3>
          <div className="space-y-2">
            {effectSliders.map((s) => (
              <NeonSlider
                key={s.key}
                label={s.label}
                value={ctx[s.key]}
                min={s.min}
                max={s.max}
                color={s.color}
                onChange={(v) => handleChange(s.key, v)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const AdvancedFiltersPanel = withInteractable(AdvancedFiltersBase, {
  componentName: "AdvancedFilters",
  description:
    "Advanced image filter panel with 11 adjustable properties across Light, Color, and Effects groups. Use when the user wants to adjust specific filter values, enhance, beautify, or modify their image. Provide values within the specified ranges.",
  propsSchema: advancedFiltersSchema,
});

export { advancedFiltersSchema };
