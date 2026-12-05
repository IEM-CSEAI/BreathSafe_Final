export default function AnalyticsCard({ title, subtitle, right, children, className = "" }) {
  return (
    <section
      className={`flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface p-3 shadow-xs ${className}`}
    >
      {/* Header wraps on narrow screens so the title never gets squashed by the legend/badge */}
      <header className="mb-1.5 flex shrink-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-border/40 pb-1.5">
        <div className="min-w-0 max-w-full">
          <h2 className="text-xs font-bold uppercase tracking-wider text-fg sm:truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] font-medium leading-snug text-muted sm:truncate">
              {subtitle}
            </p>
          )}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {children}
      </div>
    </section>
  );
}
