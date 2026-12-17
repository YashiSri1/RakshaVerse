export function Card({ children, className = '', hover = false, tone = 'default' }) {
  const toneSurface =
    tone === 'lavender'
      ? 'bg-gradient-to-br from-white via-[#faf6fe] to-[#f3ebfc] border-[#e2d4f4]'
      : tone === 'peach'
      ? 'bg-gradient-to-br from-white via-[#fff9f5] to-[#fdeee5] border-[#f4d8cb]'
      : tone === 'blush'
      ? 'bg-gradient-to-br from-white via-[#fff8fa] to-[#fcedf1] border-[#f2d0da]'
      : 'bg-white/95 border-[#eadff5]';

  return (
    <div
      className={`rounded-3xl border p-5 sm:p-6 shadow-[0_10px_35px_-15px_rgba(54,22,71,0.12)] ${toneSurface} ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_-15px_rgba(102,46,130,0.2)] hover:border-[#cbb2ea]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, badge }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-base sm:text-lg font-bold text-[#2a1735]">{title}</h3>
          {badge && (
            <span className="inline-flex items-center rounded-full bg-[#f6f1fc] px-3 py-0.5 text-xs font-semibold text-[#662e82] border border-[#d8c4f0]">
              {badge}
            </span>
          )}
        </div>
        {subtitle && <p className="mt-1 text-xs sm:text-sm text-[#6d527d]">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StatCard({ label, value, hint, icon: Icon, tone = 'purple' }) {
  const toneClasses = {
    purple: 'bg-[#f6f1fc] text-[#662e82] border-[#d8c4f0]',
    cyan: 'bg-[#fef0e8] text-[#9b4b38] border-[#f4d4c3]',
    navy: 'bg-[#fdf1f3] text-[#9c3e58] border-[#f0cdd7]',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7d628c]">{label}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#2a1735]">{value}</p>
          {hint && <p className="mt-1 text-xs text-[#6d527d]">{hint}</p>}
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
              toneClasses[tone] || toneClasses.purple
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </Card>
  );
}
