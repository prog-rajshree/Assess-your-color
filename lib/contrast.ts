/**
 * Color parsing and WCAG 2.x contrast math.
 *
 * Kept entirely pure (no React, no DOM) so the numbers can be unit
 * tested in isolation and trusted — the brief is explicit that
 * results must be accurate, so this file is the one place that math
 * lives, and every component reads contrast values through it rather
 * than recomputing anything inline.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

const HEX_PATTERN = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/** Normalizes a hex string to "#rrggbb" form, or null if invalid. */
export function normalizeHex(input: string): string | null {
  const trimmed = input.trim();
  if (!HEX_PATTERN.test(trimmed)) return null;

  const hex = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
  if (hex.length === 3) {
    const expanded = hex
      .split('')
      .map((c) => c + c)
      .join('');
    return `#${expanded.toLowerCase()}`;
  }
  return `#${hex.toLowerCase()}`;
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null;
}

export function hexToRgb(hex: string): RGB | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;

  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return { r, g, b };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * WCAG relative luminance.
 * https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */
export function relativeLuminance({ r, g, b }: RGB): number {
  const toLinear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };

  const rLin = toLinear(r);
  const gLin = toLinear(g);
  const bLin = toLinear(b);

  return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
}

/**
 * WCAG contrast ratio between two colors, always returned as a value
 * from 1 (no contrast) to 21 (max contrast, black on white).
 * https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */
export function contrastRatio(colorA: RGB, colorB: RGB): number {
  const l1 = relativeLuminance(colorA);
  const l2 = relativeLuminance(colorB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface WcagResult {
  ratio: number;
  aaLarge: boolean; // >= 3:1
  aaNormal: boolean; // >= 4.5:1
  aaa: boolean; // >= 7:1
}

export const WCAG_THRESHOLDS = {
  aaLarge: 3,
  aaNormal: 4.5,
  aaa: 7,
} as const;

export function evaluateWcag(textColor: RGB, backgroundColor: RGB): WcagResult {
  const ratio = contrastRatio(textColor, backgroundColor);
  return {
    ratio,
    aaLarge: ratio >= WCAG_THRESHOLDS.aaLarge,
    aaNormal: ratio >= WCAG_THRESHOLDS.aaNormal,
    aaa: ratio >= WCAG_THRESHOLDS.aaa,
  };
}

/** Formats a ratio as "4.5:1" / "21:1" with one decimal place, dropped if .0. */
export function formatRatio(ratio: number): string {
  const rounded = Math.round(ratio * 10) / 10;
  const display = rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1);
  return `${display}:1`;
}
