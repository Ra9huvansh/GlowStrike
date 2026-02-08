"use client";

import { useTamboThreadInput } from "@tambo-ai/react";
import { Wand2, Send, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function AICommandBar() {
  const [isOpen, setIsOpen] = useState(false);
  const { value: input, setValue: setInput, submit } = useTamboThreadInput();

  const handleSubmit = () => {
    if (!input.trim()) return;
    submit();
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-32 right-6 z-30",
          "w-12 h-12 rounded-full",
          "bg-gradient-to-r from-neon-pink to-neon-purple",
          "flex items-center justify-center",
          "neon-glow-pink hover:shadow-[0_0_30px_rgba(255,45,123,0.5)]",
          "transition-all duration-200 cursor-pointer"
        )}
        title="AI Command"
      >
        <Wand2 className="w-5 h-5 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-32 right-6 z-30 animate-float-up">
      <div className="glass-strong rounded-2xl p-1 flex items-center gap-1 w-72 neon-glow-pink">
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded-xl hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4 text-white/50" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Make it dreamy..."
          autoFocus
          className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none px-2"
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className={cn(
            "p-2 rounded-xl transition-all",
            input.trim()
              ? "bg-neon-pink/20 text-neon-pink hover:bg-neon-pink/30"
              : "text-white/20"
          )}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
