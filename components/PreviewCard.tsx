interface PreviewCardProps {
  textColor: string;
  backgroundColor: string;
}

export function PreviewCard({ textColor, backgroundColor }: PreviewCardProps) {
  return (
    <div
      className="rounded-2xl border border-border p-8 sm:p-10 transition-colors"
      style={{ backgroundColor, color: textColor }}
      role="img"
      aria-label={`Preview of ${textColor} text on ${backgroundColor} background`}
    >
      <h3 className="text-2xl font-semibold mb-2">Heading example</h3>
      <p className="text-base leading-relaxed max-w-md">
        This is how your text will appear on the selected background color. Read this paragraph at
        a normal distance to judge how comfortable it feels.
      </p>
    </div>
  );
}
