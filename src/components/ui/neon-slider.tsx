"use client";

import { cn } from "@/lib/utils";

interface NeonSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  color?: "pink" | "cyan" | "purple";
  onChange: (value: number) => void;
  className?: string;
}

export function NeonSlider({
  label,
  value,
  min,
  max,
  step = 1,
  color = "pink",
  onChange,
  className,
}: NeonSliderProps) {
  const percent = ((value - min) / (max - min)) * 100;
  const trackColor = {
    pink: "#ff2d7b",
    cyan: "#00f5ff",
    purple: "#b829ff",
  }[color];

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/60">{label}</span>
        <span className="text-white/80 tabular-nums font-mono">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn("neon-slider w-full", color)}
        style={{
          background: `linear-gradient(to right, ${trackColor} 0%, ${trackColor} ${percent}%, rgba(255,255,255,0.1) ${percent}%, rgba(255,255,255,0.1) 100%)`,
        }}
      />
    </div>
  );
}
