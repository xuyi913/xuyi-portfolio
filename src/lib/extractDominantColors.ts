/** Client-side dominant color extraction from an image URL (same-origin). */

export type Rgb = { r: number; g: number; b: number };

function toHex({ r, g, b }: Rgb): string {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function saturation({ r, g, b }: Rgb): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === 0) return 0;
  return (max - min) / max;
}

function luminance({ r, g, b }: Rgb): number {
  return (r * 299 + g * 587 + b * 114) / 1000;
}

/**
 * Extract up to `count` vivid accent colors from an image.
 * Falls back to empty array on failure (CORS / decode errors).
 */
export async function extractDominantColors(
  src: string,
  count = 4,
): Promise<string[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve([]);
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        const buckets = new Map<string, { color: Rgb; weight: number }>();

        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 200) continue;
          const color: Rgb = {
            r: data[i],
            g: data[i + 1],
            b: data[i + 2],
          };
          const lum = luminance(color);
          const sat = saturation(color);
          // Skip near-black / near-white / grey
          if (lum < 32 || lum > 230 || sat < 0.12) continue;

          const key = `${color.r >> 4},${color.g >> 4},${color.b >> 4}`;
          const weight = 0.45 + sat * 0.55;
          const prev = buckets.get(key);
          if (prev) {
            prev.weight += weight;
            prev.color = {
              r: Math.round((prev.color.r + color.r) / 2),
              g: Math.round((prev.color.g + color.g) / 2),
              b: Math.round((prev.color.b + color.b) / 2),
            };
          } else {
            buckets.set(key, { color, weight });
          }
        }

        const ranked = [...buckets.values()]
          .sort((a, b) => b.weight - a.weight)
          .slice(0, count)
          .map((entry) => toHex(entry.color));

        resolve(ranked);
      } catch {
        resolve([]);
      }
    };

    img.onerror = () => resolve([]);
    img.src = src;
  });
}
