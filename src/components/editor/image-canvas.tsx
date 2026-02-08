"use client";

import { useFilterContext } from "@/contexts/filter-context";
import {
  buildFullCssFilter,
  buildVignetteStyle,
  buildGrainStyle,
} from "@/lib/filter-utils";
import { Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

export function ImageCanvas() {
  const ctx = useFilterContext();
  const { imageDataUrl, setFilters, vignette, grain } = ctx;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragCounter = useRef(0);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilters({ imageDataUrl: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    },
    [setFilters]
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      dragCounter.current = 0;
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      e.target.value = "";
    },
    [handleFile]
  );

  const removeImage = useCallback(() => {
    setFilters({ imageDataUrl: null });
  }, [setFilters]);

  const filterCss = buildFullCssFilter(ctx);
  const vignetteStyle = buildVignetteStyle(vignette);
  const grainStyle = buildGrainStyle(grain);

  return (
    <div
      className="flex-1 flex items-center justify-center relative overflow-hidden"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {imageDataUrl ? (
        <>
          <div className="relative max-w-full max-h-full">
            <img
              src={imageDataUrl}
              alt="Uploaded image"
              style={{
                filter: filterCss,
                transition: "filter 0.3s ease",
              }}
              className="max-w-full max-h-[calc(100vh-200px)] object-contain rounded-xl"
            />
            {vignetteStyle && <div style={vignetteStyle} />}
            {grainStyle && <div style={grainStyle} />}
          </div>
          <button
            onClick={removeImage}
            className="absolute top-4 right-4 glass rounded-full p-2 hover:bg-white/10 transition-colors z-20"
            title="Remove image"
          >
            <X className="w-4 h-4 text-white/70" />
          </button>
        </>
      ) : (
        <label
          htmlFor="editor-image-upload"
          className={`flex flex-col items-center justify-center gap-4 p-16 rounded-2xl cursor-pointer transition-all duration-300 border-2 border-dashed ${
            isDragging
              ? "border-neon-pink bg-neon-pink/5 neon-glow-pink"
              : "border-white/20 hover:border-neon-pink/50 hover:bg-white/[0.02]"
          }`}
        >
          <div
            className={`p-4 rounded-full ${isDragging ? "bg-neon-pink/10" : "bg-white/5"} transition-colors`}
          >
            <Upload
              className={`w-8 h-8 ${isDragging ? "text-neon-pink" : "text-white/40"} transition-colors`}
            />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-white/70">
              Drop an image here or click to upload
            </p>
            <p className="text-xs text-white/30 mt-1">PNG, JPG, or WebP</p>
          </div>
          <input
            ref={fileInputRef}
            id="editor-image-upload"
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="sr-only"
          />
        </label>
      )}
    </div>
  );
}
