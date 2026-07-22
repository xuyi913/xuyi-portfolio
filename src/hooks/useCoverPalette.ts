"use client";

import { useEffect, useState } from "react";
import { extractDominantColors } from "@/lib/extractDominantColors";

const cache = new Map<string, string[]>();

/**
 * Resolve a vivid palette from album cover art, falling back to `fallback`.
 */
export function useCoverPalette(coverSrc: string, fallback: string): string[] {
  const [palette, setPalette] = useState<string[]>(() => {
    const cached = cache.get(coverSrc);
    return cached?.length ? cached : [fallback];
  });

  useEffect(() => {
    let cancelled = false;
    const cached = cache.get(coverSrc);
    if (cached?.length) {
      setPalette(cached);
      return;
    }

    setPalette([fallback]);

    extractDominantColors(coverSrc, 4).then((colors) => {
      if (cancelled) return;
      const next = colors.length ? colors : [fallback];
      cache.set(coverSrc, next);
      setPalette(next);
    });

    return () => {
      cancelled = true;
    };
  }, [coverSrc, fallback]);

  return palette;
}
