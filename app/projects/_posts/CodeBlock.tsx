/** Focusable so keyboard users can scroll long lines. */
export default function CodeBlock({ label, children }: { label: string; children: string }) {
  return (
    <pre
      tabIndex={0}
      role="region"
      aria-label={label}
      className="overflow-x-auto rounded-xl border bg-card p-4 font-mono text-sm leading-relaxed text-foreground"
    >
      <code>{children}</code>
    </pre>
  );
}
