"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface AISuggestionPillProps {
  text: string;
  onClick: () => void;
  className?: string;
}

export function AISuggestionPill({ text, onClick, className }: AISuggestionPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "pointer-events-auto animate-float-up",
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full",
        "glass border border-neon-pink/30",
        "text-xs text-white/80 font-medium",
        "hover:bg-neon-pink/10 hover:border-neon-pink/50 hover:neon-glow-pink",
        "transition-all duration-200 cursor-pointer",
        "shadow-[0_0_10px_rgba(255,45,123,0.15)]",
        className
      )}
    >
      <Sparkles className="w-3 h-3 text-neon-pink" />
      <span className="max-w-[180px] truncate">{text}</span>
    </button>
  );
}
