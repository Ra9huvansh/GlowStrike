"use client";

import { cn } from "@/lib/utils";

interface GlassmorphismCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: "pink" | "cyan" | "purple" | "none";
  children: React.ReactNode;
}

export function GlassmorphismCard({
  glow = "none",
  children,
  className,
  ...props
}: GlassmorphismCardProps) {
  const glowClass = {
    pink: "neon-glow-pink",
    cyan: "neon-glow-cyan",
    purple: "neon-glow-purple",
    none: "",
  }[glow];

  return (
    <div
      className={cn("glass rounded-xl p-4", glowClass, className)}
      {...props}
    >
      {children}
    </div>
  );
}
