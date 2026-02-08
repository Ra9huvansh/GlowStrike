"use client";

import { useFilterContext } from "@/contexts/filter-context";
import { GlowButton } from "@/components/ui/glow-button";
import { ArrowLeft, Undo2, Redo2, Download } from "lucide-react";
import Link from "next/link";

interface TopBarProps {
  onDownload: () => void;
}

export function TopBar({ onDownload }: TopBarProps) {
  const { undo, redo, canUndo, canRedo } = useFilterContext();

  return (
    <div className="glass-strong flex items-center justify-between px-4 py-3 z-50">
      <div className="flex items-center gap-3">
        <Link href="/">
          <GlowButton variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </GlowButton>
        </Link>
        <h1 className="text-lg font-bold neon-text-pink hidden sm:block">
          GlowUp
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <GlowButton
          variant="ghost"
          size="sm"
          onClick={undo}
          disabled={!canUndo}
          title="Undo"
        >
          <Undo2 className="w-4 h-4" />
        </GlowButton>
        <GlowButton
          variant="ghost"
          size="sm"
          onClick={redo}
          disabled={!canRedo}
          title="Redo"
        >
          <Redo2 className="w-4 h-4" />
        </GlowButton>
        <GlowButton variant="primary" size="sm" onClick={onDownload}>
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export</span>
        </GlowButton>
      </div>
    </div>
  );
}
