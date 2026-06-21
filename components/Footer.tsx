export function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 flex flex-col items-center gap-4 text-center">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
        >
          Built for Digital Heroes
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5h6.5V10M12.5 3.5l-9 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <p className="text-sm text-ink-faint">
          Built by Rajshree Barman &middot;{' '}
          <a
            href="mailto:rajshreebarman317@gmail.com"
            className="underline hover:text-ink-muted transition-colors"
          >
            rajshreebarman317@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}
