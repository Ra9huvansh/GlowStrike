"use client";

import { TopBar } from "@/components/editor/top-bar";
import { ImageCanvas } from "@/components/editor/image-canvas";
import { PresetCarousel } from "@/components/editor/preset-carousel";
import { AdvancedFiltersPanel } from "@/components/editor/advanced-filters-panel";
import { AISuggestionOverlay } from "@/components/editor/ai-suggestion-overlay";
import { AICommandBar } from "@/components/editor/ai-command-bar";
import { FilterProvider, useFilterContext } from "@/contexts/filter-context";
import { useFilterContextAttachment } from "@/hooks/use-filter-context-attachment";
import { downloadFilteredImage } from "@/lib/download-image";
import { components, tools } from "@/lib/tambo";
import type { PresetId } from "@/lib/presets";
import { TamboProvider } from "@tambo-ai/react";

function FilterAttachmentBridge() {
  useFilterContextAttachment();
  return null;
}

function EditorContent() {
  const ctx = useFilterContext();

  const handleDownload = () => {
    downloadFilteredImage(ctx);
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0f] overflow-hidden">
      <TopBar onDownload={handleDownload} />

      {/* Main canvas area with AI overlays */}
      <div className="flex-1 relative overflow-hidden">
        <ImageCanvas />
        <AISuggestionOverlay />
        <AICommandBar />
      </div>

      {/* Preset carousel */}
      <div className="py-3 border-t border-white/5">
        <PresetCarousel
          activePresetId={ctx.activePresetId as PresetId | null}
          onPropsUpdate={() => {}}
        />
      </div>

      {/* Advanced filters */}
      <AdvancedFiltersPanel
        brightness={ctx.brightness}
        contrast={ctx.contrast}
        saturation={ctx.saturation}
        blur={ctx.blur}
        warmth={ctx.warmth}
        sharpness={ctx.sharpness}
        highlights={ctx.highlights}
        shadows={ctx.shadows}
        vignette={ctx.vignette}
        grain={ctx.grain}
        hueShift={ctx.hueShift}
        onPropsUpdate={() => {}}
      />

      <FilterAttachmentBridge />
    </div>
  );
}

export default function EditorPage() {
  return (
    <FilterProvider>
      <TamboProvider
        apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
        components={components}
        tools={tools}
        tamboUrl={process.env.NEXT_PUBLIC_TAMBO_URL}
      >
        <EditorContent />
      </TamboProvider>
    </FilterProvider>
  );
}
