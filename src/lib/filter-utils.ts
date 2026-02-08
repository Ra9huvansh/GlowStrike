import type { FilterState } from "@/contexts/filter-context";

export function buildCssFilter(state: FilterState): string {
  const parts: string[] = [];

  parts.push(`brightness(${state.brightness / 100})`);
  parts.push(`contrast(${state.contrast / 100})`);
  parts.push(`saturate(${state.saturation / 100})`);

  if (state.blur > 0) {
    parts.push(`blur(${state.blur * 0.5}px)`);
  }

  if (state.warmth !== 0) {
    // Positive warmth = sepia-like warm, negative = handled via hue
    if (state.warmth > 0) {
      parts.push(`sepia(${state.warmth / 100})`);
    }
  }

  // Hue shift: combine warmth (negative = cool shift) with explicit hueShift
  const totalHue = state.hueShift + (state.warmth < 0 ? state.warmth * 2 : 0);
  if (totalHue !== 0) {
    parts.push(`hue-rotate(${totalHue}deg)`);
  }

  return parts.join(" ");
}

export function buildVignetteStyle(vignette: number): React.CSSProperties | null {
  if (vignette <= 0) return null;
  const intensity = vignette / 100;
  return {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${intensity * 0.7}) 100%)`,
    borderRadius: "inherit",
  };
}

export function buildGrainStyle(grain: number): React.CSSProperties | null {
  if (grain <= 0) return null;
  const opacity = grain / 200;
  return {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    opacity,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    backgroundSize: "128px 128px",
    borderRadius: "inherit",
    mixBlendMode: "overlay",
  };
}

export function buildHighlightsShadowsFilter(
  highlights: number,
  shadows: number
): string {
  // Simulate highlights/shadows with additional brightness/contrast tweaks
  // This is approximate — real highlight/shadow separation needs canvas
  const parts: string[] = [];
  if (highlights !== 0) {
    // Highlights boost = slight brightness up
    parts.push(`brightness(${1 + highlights / 400})`);
  }
  if (shadows !== 0) {
    // Shadows: positive = lift shadows (lower contrast), negative = crush shadows
    parts.push(`contrast(${1 - shadows / 400})`);
  }
  return parts.join(" ");
}

export function buildFullCssFilter(state: FilterState): string {
  const base = buildCssFilter(state);
  const hlShadow = buildHighlightsShadowsFilter(state.highlights, state.shadows);
  return [base, hlShadow].filter(Boolean).join(" ");
}
