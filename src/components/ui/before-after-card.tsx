"use client";

import { cn } from "@/lib/utils";
import type { Preset } from "@/lib/presets";
import { buildCssFilter } from "@/lib/filter-utils";
import { defaultFilters } from "@/contexts/filter-context";

interface BeforeAfterCardProps {
  preset: Preset;
  className?: string;
}

const gradients = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
  "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
];

export function BeforeAfterCard({ preset, className }: BeforeAfterCardProps) {
  const idx = Math.abs(preset.id.charCodeAt(0)) % gradients.length;
  const gradient = gradients[idx];

  const filterState = { ...defaultFilters, ...preset.values };
  const filterCss = buildCssFilter(filterState);

  return (
    <div
      className={cn(
        "group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:neon-glow-pink",
        "glass border border-white/10",
        className
      )}
    >
      {/* Before (shown normally, fades on hover) */}
      <div
        className="aspect-[3/4] w-full transition-opacity duration-500 group-hover:opacity-0"
        style={{ background: gradient }}
      />

      {/* After (hidden, shown on hover) */}
      <div
        className="absolute inset-0 aspect-[3/4] w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: gradient, filter: filterCss }}
      />

      {/* Label overlay */}
      <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{preset.emoji}</span>
          <span className="text-white text-sm font-medium">{preset.name}</span>
        </div>
        <p className="text-white/50 text-xs mt-0.5">{preset.description}</p>
      </div>

      {/* Hover label */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="glass px-2 py-1 rounded-full text-[10px] text-white/80">
          After
        </span>
      </div>
    </div>
  );
}
