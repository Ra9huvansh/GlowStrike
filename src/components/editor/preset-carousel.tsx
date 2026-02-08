"use client";

import { useFilterContext } from "@/contexts/filter-context";
import { presets, type PresetId, presetIdSchema } from "@/lib/presets";
import { buildCssFilter } from "@/lib/filter-utils";
import { defaultFilters } from "@/contexts/filter-context";
import { cn } from "@/lib/utils";
import { withInteractable } from "@tambo-ai/react";
import { useEffect, useRef } from "react";
import { z } from "zod";

const presetCarouselSchema = z.object({
  activePresetId: presetIdSchema.nullable().describe(
    "ID of the active preset. One of: golden-hour, soft-glow, rose-tint, y2k, vintage-film, ice-queen, sunset-vibes, midnight-glam. Null for no preset."
  ),
});

type PresetCarouselProps = z.infer<typeof presetCarouselSchema>;

function PresetCarouselBase(props: PresetCarouselProps) {
  const { activePresetId, applyPreset, resetFilters } = useFilterContext();
  const prevPresetRef = useRef<string | null>(null);

  // Sync from Tambo props
  useEffect(() => {
    if (props.activePresetId === prevPresetRef.current) return;
    prevPresetRef.current = props.activePresetId;

    if (props.activePresetId === null) {
      resetFilters();
      return;
    }

    const preset = presets.find((p) => p.id === props.activePresetId);
    if (preset) {
      applyPreset(preset.id, preset.values);
    }
  }, [props.activePresetId, applyPreset, resetFilters]);

  const handlePresetClick = (presetId: PresetId) => {
    if (activePresetId === presetId) {
      resetFilters();
    } else {
      const preset = presets.find((p) => p.id === presetId);
      if (preset) {
        applyPreset(preset.id, preset.values);
      }
    }
  };

  const gradients = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #f093fb, #f5576c)",
    "linear-gradient(135deg, #fa709a, #fee140)",
    "linear-gradient(135deg, #4facfe, #00f2fe)",
    "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    "linear-gradient(135deg, #43e97b, #38f9d7)",
    "linear-gradient(135deg, #fccb90, #d57eeb)",
    "linear-gradient(135deg, #e0c3fc, #8ec5fc)",
  ];

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 px-4 snap-x snap-mandatory scrollbar-none">
      {presets.map((preset, idx) => {
        const isActive = activePresetId === preset.id;
        const filterState = { ...defaultFilters, ...preset.values };
        const filterCss = buildCssFilter(filterState);

        return (
          <button
            key={preset.id}
            onClick={() => handlePresetClick(preset.id)}
            className={cn(
              "flex-shrink-0 snap-center flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-200",
              isActive
                ? "glass border-neon-pink neon-glow-pink"
                : "hover:bg-white/5"
            )}
          >
            <div
              className="w-14 h-14 rounded-lg overflow-hidden"
              style={{
                background: gradients[idx % gradients.length],
                filter: filterCss,
              }}
            />
            <span className="text-[10px] text-white/60 whitespace-nowrap">
              {preset.emoji} {preset.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export const PresetCarousel = withInteractable(PresetCarouselBase, {
  componentName: "PresetCarousel",
  description:
    "Horizontal carousel of filter presets. AI can switch the active preset by setting activePresetId. Set to null to clear preset.",
  propsSchema: presetCarouselSchema,
});

export { presetCarouselSchema };
