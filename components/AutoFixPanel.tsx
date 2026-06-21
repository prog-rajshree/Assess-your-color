'use client';

import { useState } from 'react';
import { suggestAccessibleColor } from '@/lib/autoFix';
import { formatRatio, WCAG_THRESHOLDS } from '@/lib/contrast';

interface AutoFixPanelProps {
  textColor: string;
  backgroundColor: string;
  onApply: (newTextColor: string) => void;
}

/**
 * Shown only when the current combination fails AA Normal (the
 * standard most real body text needs to meet). Targets AA Normal
 * specifically, since that is the threshold that matters for most
 * real text — suggesting a fix that only clears AA Large would still
 * leave normal-sized text failing.
 */
export function AutoFixPanel({ textColor, backgroundColor, onApply }: AutoFixPanelProps) {
  const [suggestion, setSuggestion] = useState<{ hex: string; ratio: number } | null>(null);

  function handleSuggest() {
    const result = suggestAccessibleColor(textColor, backgroundColor, WCAG_THRESHOLDS.aaNormal);
    if (result) {
      setSuggestion({ hex: result.suggestedHex, ratio: result.newRatio });
    }
  }

  function handleApply() {
    if (!suggestion) return;
    onApply(suggestion.hex);
    setSuggestion(null);
  }

  return (
    <div className="rounded-2xl border border-fail-ink/20 bg-fail-bg/40 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold text-ink">This combination doesn&rsquo;t pass AA Normal</p>
          <p className="text-xs text-ink-muted mt-1 max-w-sm">
            Most body text needs at least {WCAG_THRESHOLDS.aaNormal}:1 contrast. We can suggest a
            close variant of your text color that clears it.
          </p>
        </div>
        {!suggestion && (
          <button
            type="button"
            onClick={handleSuggest}
            className="shrink-0 rounded-lg bg-ink text-surface text-sm font-medium px-4 py-2.5 hover:bg-ink/85 transition-colors"
          >
            Suggest accessible color
          </button>
        )}
      </div>

      {suggestion && (
        <div className="mt-5 pt-5 border-t border-fail-ink/15">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: textColor }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-ink-faint">Original</p>
                <p className="font-mono text-sm text-ink">{textColor}</p>
              </div>
            </div>

            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-ink-faint shrink-0" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg border border-border shrink-0"
                style={{ backgroundColor: suggestion.hex }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-ink-faint">Suggested</p>
                <p className="font-mono text-sm text-ink">{suggestion.hex}</p>
              </div>
            </div>

            <div className="ml-auto">
              <p className="text-xs text-ink-faint">New ratio</p>
              <p className="font-mono text-sm font-semibold text-pass-ink">
                {formatRatio(suggestion.ratio)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="mt-4 rounded-lg bg-accent text-white text-sm font-medium px-4 py-2.5 hover:bg-accent/90 transition-colors"
          >
            Use this color
          </button>
        </div>
      )}
    </div>
  );
}
