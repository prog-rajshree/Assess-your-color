import { WCAG_THRESHOLDS, formatRatio } from '@/lib/contrast';

interface ContrastMeterProps {
  ratio: number;
}

const SCALE_MAX = 21;

function toPercent(value: number): number {
  return Math.min(100, Math.max(0, (value / SCALE_MAX) * 100));
}

/**
 * The page's signature element: a contrast ratio measured against a
 * fixed 1:1-to-21:1 scale, with the three WCAG thresholds marked as
 * fixed points on that scale and a needle showing exactly where the
 * current combination lands. This replaces three separate pass/fail
 * rows with one instrument reading — closer to a real measuring tool
 * than a row of badges, which is the actual subject of this product.
 */
export function ContrastMeter({ ratio }: ContrastMeterProps) {
  const needlePosition = toPercent(ratio);

  const thresholds = [
    { key: 'aaLarge', label: 'AA Large', value: WCAG_THRESHOLDS.aaLarge },
    { key: 'aaNormal', label: 'AA Normal', value: WCAG_THRESHOLDS.aaNormal },
    { key: 'aaa', label: 'AAA', value: WCAG_THRESHOLDS.aaa },
  ];

  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-sm font-medium text-ink-muted">Contrast ratio</span>
        <span className="font-mono text-2xl font-semibold text-ink tabular-nums">
          {formatRatio(ratio)}
        </span>
      </div>

      <div className="relative mt-5 mb-7">
        <div className="h-2 rounded-full bg-border relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-accent rounded-full transition-[width] duration-150"
            style={{ width: `${needlePosition}%` }}
          />
        </div>

        {thresholds.map((t) => (
          <div
            key={t.key}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
            style={{ left: `${toPercent(t.value)}%` }}
          >
            <div className="w-px h-2 bg-ink/30" />
            <span className="mt-1.5 text-[10px] font-medium text-ink-faint whitespace-nowrap">
              {t.label}
            </span>
            <span className="text-[10px] font-mono text-ink-faint">{t.value}:1</span>
          </div>
        ))}

        <div
          className="absolute -top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-ink border-2 border-surface shadow-sm transition-[left] duration-150"
          style={{ left: `${needlePosition}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
