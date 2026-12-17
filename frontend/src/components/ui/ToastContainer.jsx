import { AlertTriangle, CheckCircle2, Info, ShieldAlert, X } from 'lucide-react';
import { useApp } from '../../context/useApp';

const VARIANT_STYLES = {
  success: {
    wrap: 'border-emerald-200 bg-white/95 text-[#2a1735]',
    iconWrap: 'bg-emerald-100 text-emerald-700',
    Icon: CheckCircle2,
  },
  warning: {
    wrap: 'border-amber-200 bg-white/95 text-[#2a1735]',
    iconWrap: 'bg-amber-100 text-amber-700',
    Icon: AlertTriangle,
  },
  danger: {
    wrap: 'border-[#e7b2c0] bg-[#fdf1f3] text-[#5c162b]',
    iconWrap: 'bg-[#b82d53] text-white',
    Icon: ShieldAlert,
  },
  info: {
    wrap: 'border-[#d8c4f0] bg-white/95 text-[#2a1735]',
    iconWrap: 'bg-[#f6f1fc] text-[#662e82]',
    Icon: Info,
  },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.variant] || VARIANT_STYLES.info;
        const Icon = style.Icon;
        return (
          <div
            key={toast.id}
            className={`animate-fade-in-up flex items-start gap-3 rounded-2xl border p-3.5 shadow-xl backdrop-blur-md ${style.wrap}`}
          >
            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.iconWrap}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.message && <p className="mt-0.5 text-xs opacity-85">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 opacity-60 transition-opacity hover:opacity-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
