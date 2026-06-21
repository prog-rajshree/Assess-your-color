'use client';

import { useState, useEffect, useId } from 'react';
import { isValidHex, normalizeHex } from '@/lib/contrast';

interface ColorInputProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

/**
 * Pairs a native color picker swatch with a hex text field. The two
 * stay in sync, but typing an invalid hex never propagates upward —
 * onChange only fires with confirmed-valid, normalized hex values, so
 * every consumer of this component can trust the value it receives
 * without re-validating.
 */
export function ColorInput({ label, value, onChange }: ColorInputProps) {
  const [draft, setDraft] = useState(value);
  const inputId = useId();
  const pickerId = useId();

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const hasError = draft.trim() !== '' && !isValidHex(draft);

  function handleTextChange(next: string) {
    setDraft(next);
    const normalized = normalizeHex(next);
    if (normalized) {
      onChange(normalized);
    }
  }

  function handleTextBlur() {
    if (!isValidHex(draft)) {
      setDraft(value);
    }
  }

  return (
    <div>
      <label htmlFor={inputId} className="block text-sm font-medium text-ink mb-2">
        {label}
      </label>
      <div className="flex items-center gap-2.5">
        <label htmlFor={pickerId} className="relative shrink-0">
          <span className="sr-only">{label} color picker</span>
          <input
            id={pickerId}
            type="color"
            value={isValidHex(draft) ? (normalizeHex(draft) ?? value) : value}
            onChange={(e) => onChange(e.target.value)}
            className="w-11 h-11 rounded-[10px] border border-border"
          />
        </label>
        <div className="flex-1 relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint font-mono text-sm pointer-events-none">
            #
          </span>
          <input
            id={inputId}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            value={draft.replace(/^#/, '')}
            onChange={(e) => handleTextChange(`#${e.target.value}`)}
            onBlur={handleTextBlur}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : undefined}
            placeholder="3B82F6"
            className={`w-full h-11 rounded-[10px] border bg-surface pl-7 pr-3 font-mono text-sm text-ink placeholder:text-ink-faint focus:outline-none transition-colors ${
              hasError ? 'border-fail-ink' : 'border-border focus:border-accent'
            }`}
          />
        </div>
      </div>
      {hasError && (
        <p id={`${inputId}-error`} className="text-xs text-fail-ink mt-1.5">
          Enter a valid hex code, like 3B82F6 or fff.
        </p>
      )}
    </div>
  );
}
