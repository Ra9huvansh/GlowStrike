"use client";

import { GlowButton } from "@/components/ui/glow-button";
import { BeforeAfterCard } from "@/components/ui/before-after-card";
import { presets } from "@/lib/presets";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute -top-32 -left-32 w-96 h-96 rounded-full bg-neon-pink/20 blur-[100px]" />
        <div className="animate-blob-delay-2 absolute top-1/3 right-0 w-80 h-80 rounded-full bg-neon-purple/20 blur-[100px]" />
        <div className="animate-blob-delay-4 absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-neon-cyan/15 blur-[100px]" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-neon-pink" />
          <span className="text-sm text-white/50 uppercase tracking-widest">
            AI-Powered Beauty
          </span>
        </div>

        <h1 className="text-7xl sm:text-8xl font-black tracking-tight text-center neon-text-pink mb-4">
          GlowUp
        </h1>

        <p className="text-lg sm:text-xl text-white/50 text-center max-w-md mb-10 leading-relaxed">
          Transform your photos with AI-powered filters, presets, and one-tap
          beautification magic
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link href="/editor">
            <GlowButton size="lg" pulse>
              <Sparkles className="w-4 h-4" />
              Start Editing
            </GlowButton>
          </Link>
          <Link href="/chat">
            <GlowButton variant="secondary" size="lg">
              Open Chat
            </GlowButton>
          </Link>
        </div>
      </div>

      {/* Before/After Feed Grid */}
      <div className="relative z-10 px-6 pb-20">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white/90 mb-2">
            Tap to preview
          </h2>
          <p className="text-sm text-white/40">
            Hover over any card to see the filter effect
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {presets.map((preset) => (
            <BeforeAfterCard key={preset.id} preset={preset} />
          ))}
        </div>
      </div>

      {/* Bottom nav links */}
      <div className="relative z-10 pb-12 flex justify-center gap-6 text-sm text-white/30">
        <Link href="/chat" className="hover:text-white/60 transition-colors">
          Chat
        </Link>
        <Link
          href="/interactables"
          className="hover:text-white/60 transition-colors"
        >
          Interactables
        </Link>
        <Link href="/editor" className="hover:text-white/60 transition-colors">
          Editor
        </Link>
      </div>
    </div>
  );
}
