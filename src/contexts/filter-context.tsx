"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

export interface FilterState {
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
  imageDataUrl: string | null;
  activePresetId: string | null;
}

interface FilterContextValue extends FilterState {
  setFilters: (partial: Partial<FilterState>) => void;
  resetFilters: () => void;
  applyPreset: (presetId: string | null, values: Partial<FilterState>) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const defaultFilters: FilterState = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  blur: 0,
  warmth: 0,
  sharpness: 0,
  highlights: 0,
  shadows: 0,
  vignette: 0,
  grain: 0,
  hueShift: 0,
  imageDataUrl: null,
  activePresetId: null,
};

const MAX_HISTORY = 50;

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FilterState>(defaultFilters);
  const historyRef = useRef<FilterState[]>([defaultFilters]);
  const indexRef = useRef(0);

  const pushHistory = useCallback((newState: FilterState) => {
    const trimmed = historyRef.current.slice(0, indexRef.current + 1);
    trimmed.push(newState);
    if (trimmed.length > MAX_HISTORY) trimmed.shift();
    historyRef.current = trimmed;
    indexRef.current = trimmed.length - 1;
  }, []);

  const setFilters = useCallback(
    (partial: Partial<FilterState>) => {
      setState((prev) => {
        const next = { ...prev, ...partial, activePresetId: null };
        pushHistory(next);
        return next;
      });
    },
    [pushHistory]
  );

  const resetFilters = useCallback(() => {
    setState((prev) => {
      const next = {
        ...defaultFilters,
        imageDataUrl: prev.imageDataUrl,
      };
      pushHistory(next);
      return next;
    });
  }, [pushHistory]);

  const applyPreset = useCallback(
    (presetId: string | null, values: Partial<FilterState>) => {
      setState((prev) => {
        const next = {
          ...defaultFilters,
          imageDataUrl: prev.imageDataUrl,
          ...values,
          activePresetId: presetId,
        };
        pushHistory(next);
        return next;
      });
    },
    [pushHistory]
  );

  const undo = useCallback(() => {
    if (indexRef.current <= 0) return;
    indexRef.current--;
    const prev = historyRef.current[indexRef.current];
    setState((cur) => ({ ...prev, imageDataUrl: cur.imageDataUrl }));
  }, []);

  const redo = useCallback(() => {
    if (indexRef.current >= historyRef.current.length - 1) return;
    indexRef.current++;
    const next = historyRef.current[indexRef.current];
    setState((cur) => ({ ...next, imageDataUrl: cur.imageDataUrl }));
  }, []);

  const canUndo = indexRef.current > 0;
  const canRedo = indexRef.current < historyRef.current.length - 1;

  return (
    <FilterContext.Provider
      value={{
        ...state,
        setFilters,
        resetFilters,
        applyPreset,
        undo,
        redo,
        canUndo,
        canRedo,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const ctx = useContext(FilterContext);
  if (!ctx) {
    throw new Error("useFilterContext must be used within a FilterProvider");
  }
  return ctx;
}
