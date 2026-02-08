"use client";

import { AISuggestionPill } from "./ai-suggestion-pill";
import { useTamboSuggestions } from "@tambo-ai/react";

const positions = [
  "top-6 left-6",
  "top-6 right-16",
  "bottom-28 left-6",
  "bottom-28 right-16",
];

export function AISuggestionOverlay() {
  const { suggestions, accept } = useTamboSuggestions({
    maxSuggestions: 4,
  });

  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {suggestions.slice(0, 4).map((suggestion, idx) => (
        <div
          key={suggestion.id || idx}
          className={`absolute ${positions[idx % positions.length]}`}
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <AISuggestionPill
            text={suggestion.title || suggestion.detailedSuggestion || ""}
            onClick={() => accept({ suggestion, shouldSubmit: true })}
          />
        </div>
      ))}
    </div>
  );
}
