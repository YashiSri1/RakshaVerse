import { Sparkles } from 'lucide-react';

export default function PreviewBanner({ text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#e2d1f4] bg-gradient-to-r from-[#f6f1fc] via-[#fdf9f6] to-[#fdf1f3] px-4 py-3 text-xs sm:text-sm text-[#3c234b]">
      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#662e82]" />
      <p className="leading-relaxed">
        <span className="font-semibold text-[#361647]">Interactive Preview Mode:</span>{' '}
        {text ||
          'Displayed sample items complement live client-side controls while Spring Boot REST endpoints are wired module by module.'}
      </p>
    </div>
  );
}
