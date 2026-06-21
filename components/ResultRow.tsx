interface ResultRowProps {
  label: string;
  description: string;
  passed: boolean;
}

/**
 * Pass/fail is communicated with an icon shape AND a text label, not
 * color alone — a checkmark-in-circle vs. an x-in-circle, plus the
 * word "Pass"/"Fail" written out — so the result is legible for
 * colorblind visitors using the very accessibility tool meant to
 * help avoid that exact failure mode.
 */
export function ResultRow({ label, description, passed }: ResultRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-ink-faint mt-0.5">{description}</p>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shrink-0 ${
          passed ? 'bg-pass-bg text-pass-ink' : 'bg-fail-bg text-fail-ink'
        }`}
      >
        {passed ? (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8.5l3 3 6-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
        {passed ? 'Pass' : 'Fail'}
      </span>
    </div>
  );
}
