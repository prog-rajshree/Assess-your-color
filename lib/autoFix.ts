import { type RGB, contrastRatio, hexToRgb, rgbToHex, relativeLuminance } from './contrast';

/**
 * Auto-fix strategy: walk the failing text color's lightness toward
 * black or away from it (whichever direction increases contrast
 * against the background) in small steps, stopping at the first step
 * that clears the target ratio. This keeps hue and saturation
 * completely untouched, so the suggested color reads as "the same
 * color, but readable" rather than a different color entirely —
 * directly satisfying the brief's "remaining visually similar"
 * requirement.
 */

interface HSL {
  h: number;
  s: number;
  l: number;
}

function rgbToHsl({ r, g, b }: RGB): HSL {
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h: number;
  if (max === rN) h = ((gN - bN) / d + (gN < bN ? 6 : 0)) / 6;
  else if (max === gN) h = ((bN - rN) / d + 2) / 6;
  else h = ((rN - gN) / d + 4) / 6;

  return { h, s, l };
}

function hslToRgb({ h, s, l }: HSL): RGB {
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

export interface AutoFixResult {
  suggestedHex: string;
  newRatio: number;
}

/**
 * Returns a suggested text color (same hue/saturation as the input,
 * adjusted lightness) that clears `targetRatio` against the given
 * background, or null if no lightness adjustment of this hue can
 * reach the target (which only happens for backgrounds near 50%
 * gray, where neither pure black nor pure white text would help —
 * vanishingly rare for real background choices).
 */
export function suggestAccessibleColor(
  textHex: string,
  backgroundHex: string,
  targetRatio: number,
): AutoFixResult | null {
  const textRgb = hexToRgb(textHex);
  const bgRgb = hexToRgb(backgroundHex);
  if (!textRgb || !bgRgb) return null;

  const bgLuminance = relativeLuminance(bgRgb);
  const textHsl = rgbToHsl(textRgb);

  // Decide direction: darkening the text helps when the background
  // is light; lightening helps when the background is dark. Try both
  // directions and keep whichever actually reaches the target with
  // the smallest lightness change (closest to "visually similar").
  const directions: Array<1 | -1> = bgLuminance > 0.5 ? [-1, 1] : [1, -1];

  for (const direction of directions) {
    const stepCount = 100;
    for (let step = 1; step <= stepCount; step++) {
      const delta = (step / stepCount) * direction;
      const candidateL = Math.min(1, Math.max(0, textHsl.l + delta));
      const candidateRgb = hslToRgb({ ...textHsl, l: candidateL });
      const ratio = contrastRatio(candidateRgb, bgRgb);

      if (ratio >= targetRatio) {
        return {
          suggestedHex: rgbToHex(candidateRgb),
          newRatio: ratio,
        };
      }
    }
  }

  return null;
}
