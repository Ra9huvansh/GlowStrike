"use client";

import { useFilterContext } from "@/contexts/filter-context";
import { useTamboContextHelpers } from "@tambo-ai/react";
import { useEffect, useRef } from "react";

export function useFilterContextAttachment() {
  const ctx = useFilterContext();
  const { addContextHelper, removeContextHelper } = useTamboContextHelpers();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const registeredRef = useRef(false);

  const {
    brightness,
    contrast,
    saturation,
    blur,
    warmth,
    sharpness,
    highlights,
    shadows,
    vignette,
    grain,
    hueShift,
    activePresetId,
    imageDataUrl,
  } = ctx;

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const contextValue = JSON.stringify({
        currentFilters: {
          brightness,
          contrast,
          saturation,
          blur,
          warmth,
          sharpness,
          highlights,
          shadows,
          vignette,
          grain,
          hueShift,
        },
        activePresetId,
        hasImage: imageDataUrl !== null,
      });

      addContextHelper("imageFilterState", () => contextValue);
      registeredRef.current = true;
    }, 500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [
    brightness,
    contrast,
    saturation,
    blur,
    warmth,
    sharpness,
    highlights,
    shadows,
    vignette,
    grain,
    hueShift,
    activePresetId,
    imageDataUrl,
    addContextHelper,
  ]);

  useEffect(() => {
    return () => {
      if (registeredRef.current) {
        removeContextHelper("imageFilterState");
      }
    };
  }, [removeContextHelper]);
}
