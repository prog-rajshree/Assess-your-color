'use client';

import { useMemo, useState } from 'react';
import { ColorInput } from '@/components/ColorInput';
import { PreviewCard } from '@/components/PreviewCard';
import { ContrastMeter } from '@/components/ContrastMeter';
import { ResultRow } from '@/components/ResultRow';
import { AutoFixPanel } from '@/components/AutoFixPanel';
import { Footer } from '@/components/Footer';
import { evaluateWcag, hexToRgb, WCAG_THRESHOLDS } from '@/lib/contrast';

const DEFAULT_TEXT_COLOR = '#1c1917';
const DEFAULT_BACKGROUND_COLOR = '#3b82f6';

export default function Home() {
  const [textColor, setTextColor] = useState(DEFAULT_TEXT_COLOR);
  const [backgroundColor, setBackgroundColor] = useState(DEFAULT_BACKGROUND_COLOR);

  // All calculations run synchronously in the browser on every
  // keystroke/picker change — no API calls, no loading state, per the
  // brief's performance requirements. useMemo just avoids redundant
  // recomputation on unrelated re-renders.
  const result = useMemo(() => {
    const textRgb = hexToRgb(textColor);
    const bgRgb = hexToRgb(backgroundColor);
    if (!textRgb || !bgRgb) return null;
    return evaluateWcag(textRgb, bgRgb);
  }, [textColor, backgroundColor]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-10">
          <header className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              Accessible Color Studio
            </h1>
            <p className="text-ink-muted mt-2.5 max-w-md mx-auto">
              Check color accessibility and improve readability instantly.
            </p>
          </header>

          <section aria-label="Color selection" className="grid sm:grid-cols-2 gap-5 mb-8">
            <ColorInput label="Text color" value={textColor} onChange={setTextColor} />
            <ColorInput label="Background color" value={backgroundColor} onChange={setBackgroundColor} />
          </section>

          <section aria-label="Live preview" className="mb-8">
            <PreviewCard textColor={textColor} backgroundColor={backgroundColor} />
          </section>

          {result && (
            <>
              <section
                aria-label="Contrast results"
                className="rounded-2xl border border-border bg-surface p-6 sm:p-8 mb-6"
              >
                <ContrastMeter ratio={result.ratio} />

                <div className="divide-y divide-border border-t border-border mt-2">
                  <ResultRow
                    label="AA Large Text"
                    description={`Headings and large text \u2014 needs ${WCAG_THRESHOLDS.aaLarge}:1`}
                    passed={result.aaLarge}
                  />
                  <ResultRow
                    label="AA Normal Text"
                    description={`Most body text \u2014 needs ${WCAG_THRESHOLDS.aaNormal}:1`}
                    passed={result.aaNormal}
                  />
                  <ResultRow
                    label="AAA"
                    description={`Enhanced contrast \u2014 needs ${WCAG_THRESHOLDS.aaa}:1`}
                    passed={result.aaa}
                  />
                </div>
              </section>

              {!result.aaNormal && (
                <section aria-label="Auto fix suggestion" className="mb-8">
                  <AutoFixPanel
                    textColor={textColor}
                    backgroundColor={backgroundColor}
                    onApply={setTextColor}
                  />
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
